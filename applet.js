const Applet = imports.ui.applet;
const Util = imports.misc.util;
const Main = imports.ui.main;
const PopupMenu = imports.ui.popupMenu;

class MojAplet extends Applet.TextIconApplet {
    constructor(metadata, orientation, panelHeight, instanceId) {
        super(orientation, panelHeight, instanceId);

        // Ustawienie ikony (z motywów systemowych) i tekstu na panelu
        this.set_applet_icon_name("xsi-display");
        // this.set_applet_label("Test!");
        this.set_applet_tooltip("Kliknij mnie, aby zobaczyć wiadomość w logu systemowym.");
        this.menu = new Applet.AppletPopupMenu(this, orientation);
        const opcje = 
        [
            {id: 1, label: "Tylko ekran komputera"},
            {id: 2, label: "Duplikuj ekran"},
            {id: 3, label: "Rozszerz ekran"},
            {id: 4, label: "Tylko drugi ekran"}
        ]

        for (const opcja of opcje) {
            const item = new PopupMenu.PopupMenuItem(opcja.label);
            this.menu.addMenuItem(item);
            item.connect("activate", () => { 
                global.log(`Wybrano opcję: ${opcja.label}`); 
            });
        }
    }

    // Reakcja na kliknięcie lewym przyciskiem myszy
    on_applet_clicked() {
        global.log('Otworzono menu apletu');
        this.menu.toggle();

    }
}

function main(metadata, orientation, panelHeight, instanceId) {
    return new MojAplet(metadata, orientation, panelHeight, instanceId);
}