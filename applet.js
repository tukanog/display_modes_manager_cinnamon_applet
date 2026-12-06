const Applet = imports.ui.applet;
const Util = imports.misc.util;
const Main = imports.ui.main;
const PopupMenu = imports.ui.popupMenu;

class DisplaysManager extends Applet.TextIconApplet {
    constructor(metadata, orientation, panelHeight, instanceId) {
        super(orientation, panelHeight, instanceId);

        // Ustawienie ikony (z motywów systemowych) i tekstu na panelu
        this.set_applet_icon_name("xsi-display");
        // this.set_applet_label("Test!");
        this.set_applet_tooltip("Screen Options");
        this.menu = new Applet.AppletPopupMenu(this, orientation);
        const options = 
        [
            {id: 1, label: "PC screen only"},
            {id: 2, label: "Duplicate screen"},
            {id: 3, label: "Extend screen"},
            {id: 4, label: "Secondary screen only"}
        ]

        for (const option of options) {
            const item = new PopupMenu.PopupMenuItem(option.label);
            this.menu.addMenuItem(item);
            item.connect("activate", () => { 
                global.log(`Chosen option: ${option.label}`); 
            });
        }
    }

    // Reakcja na kliknięcie lewym przyciskiem myszy
    on_applet_clicked() {
        // global.log('Otworzono menu apletu');
        this.menu.toggle();

    }
}

function main(metadata, orientation, panelHeight, instanceId) {
    return new DisplaysManager(metadata, orientation, panelHeight, instanceId);
}