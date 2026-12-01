const Applet = imports.ui.applet;
const Util = imports.misc.util;
const Main = imports.ui.main;

class MojAplet extends Applet.TextIconApplet {
    constructor(metadata, orientation, panelHeight, instanceId) {
        super(orientation, panelHeight, instanceId);

        // Ustawienie ikony (z motywów systemowych) i tekstu na panelu
        this.set_applet_icon_name("xsi-display");
        this.set_applet_label("Test!");
        this.set_applet_tooltip("Kliknij mnie, aby zobaczyć wiadomość w logu systemowym.");
    }

    // Reakcja na kliknięcie lewym przyciskiem myszy
    on_applet_clicked() {
        global.log('Kliknięto aplet testowy') // alt + f2 > lg
    }
}

function main(metadata, orientation, panelHeight, instanceId) {
    return new MojAplet(metadata, orientation, panelHeight, instanceId);
}