package main

import (
	"context"
	"fmt"
	"log"
	"os"
	"os/exec"

	goruntime "runtime"

	"github.com/go-vgo/robotgo"
	"github.com/wailsapp/wails/v2/pkg/runtime"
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

func (a *App) BringToFront() {
	runtime.WindowShow(a.ctx)
	robotgo.ActivePid(os.Getpid())
	currentX, currentY := runtime.WindowGetPosition(a.ctx)
	log.Printf("Current coordinates are %d, %d", currentX, currentY)
	// runtime.WindowSetPosition(a.ctx, 0, 0)
}

// Greet returns a greeting for the given name
func (a *App) CloseWindow() {
	runtime.WindowHide(a.ctx)
}

func (a *App) ShowStylus(query string) {
	// Open Browser with stylus
	openbrowser("http://google.com/search?q=" + query)
}

func openbrowser(url string) {
	var err error

	switch goruntime.GOOS {
	case "linux":
		err = exec.Command("xdg-open", url).Start()
	case "windows":
		err = exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
	case "darwin":
		err = exec.Command("open", url).Start()
	default:
		err = fmt.Errorf("unsupported platform")
	}
	if err != nil {
		log.Fatal(err)
	}

}
