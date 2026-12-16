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
    }
     
    on_applet_clicked() {
        global.log('Otworzono aplet')
        this.menu.removeAll()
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
            if (DISPLAYS_NAMES.length <= 1 && OPTION.id >= 2) {
                item.setSensitive(false)
            }
            switch (OPTION.id) {
                case 1: // pc screen only
                    item.connect("activate", () => {
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --auto --primary");
                        for (let i = 1; i < DISPLAYS_NAMES.length; i++) {
                            GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --off");
                        }
                    });
                    break;
                case 2: // duplicate
                    item.connect("activate", () => {
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --auto --primary");
                        for (let i = 1; i < DISPLAYS_NAMES.length; i++) {
                            GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --same-as " + DISPLAYS_NAMES[0] + " --auto");
                        }
                    });
                    break;
                case 3: // extend
                    item.connect("activate", () => {
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --auto --primary");
                        for (let i = 1; i < DISPLAYS_NAMES.length; i++) {
                            GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --auto --right-of " + DISPLAYS_NAMES[i - 1]);
                        }
                    });
                    break;
                case 4: // additional screens only
                    item.connect("activate", () => {
                        for (let i = 1; i < DISPLAYS_NAMES.length; i++) {
                            if (i === 1) {
                                GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --auto --primary");      
                            } else {
                                GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[i] + " --auto");
                            }
                        }
                        GLIB.spawn_command_line_sync("xrandr --output " + DISPLAYS_NAMES[0] + " --off");
                    });
                    break;
            }
        }
        this.menu.toggle();
    }
}

function main(metadata, orientation, panelHeight, instanceId) {
    return new DisplayModesManager(metadata, orientation, panelHeight, instanceId);
}