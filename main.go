package main

import (
	"embed"

	"github.com/wailsapp/wails/v3/pkg/application"
)

//go:embed all:frontend/dist
var assets embed.FS

func main() {

    app := application.New(application.Options{
        Name: "Kanteen",
        Services: []application.Service{
            application.NewService(&AppService{}),
        },
        Assets: application.AssetOptions{
            Handler: application.AssetFileServerFS(assets),
        },
    });

    app.Window.NewWithOptions(application.WebviewWindowOptions{
        Title: "Kanteen",
        Width:  1024,
        Height: 768,
    })

    err := app.Run()
    if err != nil {
        panic(err)
    }
}
