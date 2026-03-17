export default class MapController {
    constructor(initializeMapUseCase, getPolygonGeoJSOUseCase) {
        this.initializeMapUseCase = initializeMapUseCase;
        this.getPolygonGeoJSOUseCase = getPolygonGeoJSOUseCase;
    }

    async init(containerId) {
        await this.initializeMapUseCase.execute(containerId);
        console.log('Controller Init');
    }

    async getPolygonGeoJSON() {
        const getPolygonGeoJSON = await this.getPolygonGeoJSOUseCase.execute();
        console.log(getPolygonGeoJSON);
        return getPolygonGeoJSON;
    }
}
