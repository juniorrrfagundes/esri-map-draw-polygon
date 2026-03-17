export default class DrawController {
    constructor(drawPolygon, editPolygon, deletePolygon, deleteAllPolygons) {
        this.drawPolygon = drawPolygon;
        this.editPolygon = editPolygon;
        this.deletePolygon = deletePolygon;
        this.deleteAllPolygons = deleteAllPolygons;
    }

    draw() {
        this.drawPolygon.execute();
    }

    edit() {
        this.editPolygon.execute();
    }

    delete() {
        this.deletePolygon.execute();
    }

    deleteAll() {
        this.deleteAllPolygons.execute({
            confirm: (msg) => confirm(msg),
        });
    }
}
