const APPLET = imports.ui.applet;
const UTIL = imports.misc.util;
const MAIN = imports.ui.main;
const POPUP_MENU = imports.ui.popupMenu;
const GLIB = imports.gi.GLib;
const BYTE_ARRAY = imports.byteArray;

class DisplayModesManager extends APPLET.TextIconApplet {
    constructor(metadata, orientation, panelHeight, instanceId) {
        super(orientation, panelHeight, instanceId);

        this.set_applet_icon_name("xsi-display");
        this.set_applet_tooltip("Display Modes Manager");

        this.menu = new APPLET.AppletPopupMenu(this, orientation);
        
        const XRANDR_OUTPUT = GLIB.spawn_command_line_sync("xrandr --query");
        const DISPLAYS_LIST = BYTE_ARRAY.toString(XRANDR_OUTPUT[1]).split("\n").filter(line => line.includes(" connected"));
        let i = 0;
        const DISPLAYS_NAMES = [];
        DISPLAYS_LIST.forEach(display => {
            DISPLAYS_NAMES[i] = display.split(" ")[0];
            i++;
        });

        const OPTIONS = 
        [
            {id: 1, label: "PC screen only"},
            {id: 2, label: "Duplicate screen"},
            {id: 3, label: "Extend screen"},
            {id: 4, label: "Additional screens only"}
        ];

        for (const OPTION of OPTIONS) {
            const item = new POPUP_MENU.PopupMenuItem(OPTION.label);
            this.menu.addMenuItem(item);
            switch (OPTION.id) {
                case 1:
                    item.connect("activate", () => {
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --auto --primary");
                        for (let i = 1; i < DISPLAYS_NAMES.length; i++) {
                            GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --off");
                        }
                    });
                    break;
                case 2:
                    item.connect("activate", () => {
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --auto --primary");
                        for (let i = 1; i < DISPLAYS_NAMES.length; i++) {
                            GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --auto");
                        }
                    });
                    break;
                case 3:
                    item.connect("activate", () => {
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --auto --primary");
                        for (let i = 1; i < DISPLAYS_NAMES.length; i++) {
                            GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --same-as " + DISPLAYS_NAMES[0] + " --auto");
                        }
                    });
                    break;
                case 4:
                    item.connect("activate", () => {
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --off");
                    });
                    break;
            }
        }

        // if (DISPLAYS_NAMES.length > 1) {
        
        // } else {

        // }
    }
     
    on_applet_clicked() {
        this.menu.toggle();
    }
}

function main(metadata, orientation, panelHeight, instanceId) {
    return new DisplayModesManager(metadata, orientation, panelHeight, instanceId);
}