package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
    "github.com/wailsapp/wails/v3/pkg/application"
	"github.com/google/uuid"
)

type AppService struct{
    ctx context.Context
}

func NewAppService(app *application.App) *AppService{
    return &AppService{}
}

func (s *AppService) ServiceStartup(ctx context.Context, options application.ServiceOptions) error {
    s.ctx = ctx
    return nil
}

type Canteen struct {
	Name  string `json:"name"`
	Wines []Wine `json:"wines"`
}

type Wine struct {
	ID        string    `json:"ID"`
	Name      string    `json:"name"`
	Type      WineTypes `json:"type"`
	Year      int       `json:"year"`
	Ranking   float32       `json:"ranking"`
	Available bool      `json:"available"`
	Quantity  int       `json:"quantity"`
}

type WineTypes string

const (
	Red   WineTypes = "RED"
	White WineTypes = "WHITE"
	Rose  WineTypes = "ROSE"
	None  WineTypes = ""
)

// Greet returns a greeting for the given name
func (a *AppService) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

// CheckCanteenFile tells if there is the Canteen File
func (a *AppService) CheckCanteenFile() bool {
	path, pathErr := os.UserHomeDir()
	if pathErr != nil {
		fmt.Println("Error while reading user home dir\n")
		return false
	}
	fmt.Println(`User home dir:` + path)
	dirname, folderErr := os.ReadDir(filepath.Join(path, ".kanteen"))
	if folderErr != nil {
		fmt.Println("Kanteen folder does not exist\n")
		return false
	}
	found := false
	for i := 0; i < len(dirname) && !found; i++ {
		if dirname[i].Name() == "default.knt" {
			fmt.Println("Found kanteen file!\n")
			found = true
		}
	}
	return found
}

func (a *AppService) CreateNewCanteenFile(newCanteenData []byte) bool {
	path, pathErr := os.UserHomeDir()
	if pathErr != nil {
		fmt.Println("Error while reading user home dir\n")
		return false
	}
	fmt.Println(`User home dir:` + path)
	dirname, folderErr := os.ReadDir(filepath.Join(path, ".kanteen"))
	if folderErr != nil {
		fmt.Println("Kanteen folder does not exist\n")
		mkFolderErr := os.Mkdir(filepath.Join(path, ".kanteen"), os.ModePerm)
		if mkFolderErr != nil {
			fmt.Println("Error while creating kanteen directory\n")
			return false
		}
		fmt.Println("Created kanteen folder\n")
	}
	fmt.Println(dirname)
	created := false
	createFileError := os.WriteFile(filepath.Join(path, ".kanteen", "default.knt"), newCanteenData, os.ModePerm)
	if createFileError != nil {
		created = false
	} else {
		created = true
	}
	return created
}

func (a *AppService) ReadCanteenFile() (string, error) {
	fmt.Println("Reading canteen file")
	path, pathErr := os.UserHomeDir()
	if pathErr != nil {
		fmt.Println("Error while reading user home dir\n")
		return "", errors.New("Cannot read user home dir")
	}
	fileContent, err := os.ReadFile(filepath.Join(path, ".kanteen", "default.knt"))
	if err != nil {
		fmt.Println("Error while reading file")
		return "", errors.New("Cannot read file")
	}
	return string(fileContent), nil
}

func (a *AppService) GetCanteen() (Canteen){
    return Canteen{
    		Wines: []Wine{},
    	}
}

func (a *AppService) SaveWineToCanteen(newWine Wine) error {
	newWine.ID = uuid.New().String()
	currentCanteen := Canteen{
		Name:  "Placeholder canteen",
		Wines: []Wine{},
	}
	content, err := a.ReadCanteenFile()

	if err == nil && len(content) > 0 {
		unmarshalErr := json.Unmarshal([]byte(content), &currentCanteen)
		if unmarshalErr != nil {
			fmt.Println("Warning: Could not parse existing JSON, starting fresh.")
		}
	}
	currentCanteen.Wines = append(currentCanteen.Wines, newWine)
	updatedJson, marshalErr := json.MarshalIndent(currentCanteen, "", "  ")
	if marshalErr != nil {
		return fmt.Errorf("failed to encode wines: %w", marshalErr)
	}

	path, _ := os.UserHomeDir()
	filePath := filepath.Join(path, ".kanteen", "default.knt")

	writeErr := os.WriteFile(filePath, updatedJson, 0644)
	if writeErr != nil {
		return fmt.Errorf("failed to write file: %w", writeErr)
	}

	return nil
}

func (a *AppService) UpdateWineInCanteen(updatedWine Wine) error {
    content, err := a.ReadCanteenFile()
    if err != nil {
        return err
    }

    var canteen Canteen
    err = json.Unmarshal([]byte(content), &canteen)
    if err != nil {
        return err
    }

    // 2. Trova il vino nell'array e aggiornalo
    wineFound := false
    for i, w := range canteen.Wines {
        if w.ID == updatedWine.ID {
            canteen.Wines[i] = updatedWine
            wineFound = true
            break
        }
    }

    if !wineFound {
        return fmt.Errorf("impossibile aggiornare: vino con ID %s non trovato", updatedWine.ID)
    }

    newData, err := json.MarshalIndent(canteen, "", "  ")
    if err != nil {
        return err
    }

    path, pathErr := os.UserHomeDir()
    if pathErr != nil {
        return errors.New("cannot read user home dir")
    }
    filePath := filepath.Join(path, ".kanteen", "default.knt")

    err = os.WriteFile(filePath, newData, 0644)
    if err != nil {
        return err
    }

    return nil
}

func (a *AppService) DeleteWine(wineList []Wine, wineToDelete Wine) (bool, error) {
	currentCanteen := Canteen{
		Name:  "Placeholder canteen",
		Wines: []Wine{},
	}
	content, err := a.ReadCanteenFile()

	if err == nil && len(content) > 0 {
		unmarshalErr := json.Unmarshal([]byte(content), &currentCanteen)
		if unmarshalErr != nil {
			return false, fmt.Errorf("failed to decode wines: %w", unmarshalErr)
		}
	}

	for i := 0; i < len(wineList); i++ {
		if wineList[i].ID == wineToDelete.ID {
			wineList = append(wineList[:i], wineList[i+1:]...)
		}
	}

	currentCanteen.Wines = wineList
	updatedJson, marshalErr := json.MarshalIndent(currentCanteen, "", "  ")
	if marshalErr != nil {
		return false, fmt.Errorf("failed to encode wines: %w", marshalErr)
	}

	path, _ := os.UserHomeDir()
	filePath := filepath.Join(path, ".kanteen", "default.knt")

	writeErr := os.WriteFile(filePath, updatedJson, 0644)
	if writeErr != nil {
		return false, fmt.Errorf("failed to write file: %w", writeErr)
	}
	return true, nil
}