import EsriMapAdapter from './adapters/esri/EsriMapAdapter.js';
import InitializeMap from './application/usecases/InitializeMap.js';
import MapController from './controllers/MapController.js';
import MapService from './application/services/MapService.js';
import DrawController from './controllers/DrawController.js';
import DrawPolygon from './application/usecases/DrawPolygon.js';
import DeletePolygon from './application/usecases/DeletePolygon.js';
import EditPolygon from './application/usecases/EditPolygon.js';
import DeleteAllPolygons from './application/usecases/DeleteAllPolygons.js';
import GetPolygonGeoJSON from './application/usecases/GetPolygonGeoJSON.js';
import ModalService from './application/services/ModalServices.js';

export async function IniciarModuloMapa(containerId) {
    const mapAdapter = new EsriMapAdapter();

    const mapService = new MapService(mapAdapter);
    const drawPolygon = new DrawPolygon(mapService);
    const editPolygon = new EditPolygon(mapService);
    const deletePolygon = new DeletePolygon(mapService);
    const modalService = new ModalService();
    const deleteAllPolygons = new DeleteAllPolygons(mapService, modalService);
    const getPolygonGeoJSON = new GetPolygonGeoJSON(mapService);

    const initializeMap = new InitializeMap(mapService);

    const drawController = new DrawController(
        drawPolygon,
        editPolygon,
        deletePolygon,
        deleteAllPolygons
    );

    const controller = new MapController(initializeMap, getPolygonGeoJSON);

    await controller.init(containerId);

    document.getElementById('draw').onclick = () => drawController.draw();

    document.getElementById('edit').onclick = () => drawController.edit();

    document.getElementById('delete').onclick = () => drawController.delete();

    document.getElementById('deleteAll').onclick = () =>
        drawController.deleteAll();

    document.getElementById('export').onclick = () =>
        controller.getPolygonGeoJSON();

    return mapService;
}
