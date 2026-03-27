package main

import (
	"context"
	"errors"
	"fmt"
	"os"
	"path/filepath"
)

// App struct
type App struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

// CheckCanteenFile tells if there is the Canteen File
func (a *App) CheckCanteenFile() bool {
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

func (a *App) CreateNewCanteenFile(newCanteenData []byte) bool {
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

func (a *App) ReadCanteenFile() (string, error) {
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
