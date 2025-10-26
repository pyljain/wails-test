package main

import (
	"embed"
	"fmt"

	hook "github.com/robotn/gohook"
	"github.com/wailsapp/wails/v2"
	"github.com/wailsapp/wails/v2/pkg/options"
	"github.com/wailsapp/wails/v2/pkg/options/assetserver"
	"github.com/wailsapp/wails/v2/pkg/options/mac"
)

//go:embed all:frontend/dist
var assets embed.FS

func main() {

	// Create an instance of the app structure
	app := NewApp()

	go func() {
		hook.Register(hook.KeyDown, []string{"b", "ctrl", "shift"}, func(e hook.Event) {
			fmt.Println("ctrl-shift-b")
			app.BringToFront()
			// hook.End()
		})

		// fmt.Println("--- Please press w---")
		// hook.Register(hook.KeyDown, []string{"w"}, func(e hook.Event) {
		// 	fmt.Println("w")
		// })

		s := hook.Start()
		<-hook.Process(s)
	}()

	// Create application with options
	err := wails.Run(&options.App{
		Title:     "Stylus",
		Width:     900,
		Height:    200,
		Frameless: true,
		AssetServer: &assetserver.Options{
			Assets: assets,
		},
		BackgroundColour: &options.RGBA{R: 255, G: 255, B: 255, A: 0},
		OnStartup:        app.startup,
		Bind: []interface{}{
			app,
		},
		StartHidden: true,
		Mac: &mac.Options{
			WebviewIsTransparent: true,
			WindowIsTranslucent:  true,
		},
		AlwaysOnTop: true,
	})

	if err != nil {
		println("Error:", err.Error())
	}
}
