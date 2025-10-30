interface LocationInterface {
    readonly latitude: number;
    longitude?: number | undefined;

    getLocation(address: string): {
        lat: number,
        long?: number | undefined,
    }
}

class Locatization implements LocationInterface {
    readonly latitude: number;
    longitude?: number | undefined;

    constructor(la: number, lg?: number | undefined) {
        this.latitude = la;
        this.longitude = lg;
    }

    getLocation = (address: string): { lat: number; long?: number | undefined } =>  {
        return {
            lat: this.latitude,
            long: this.longitude,
        };
    }
}


let location = new Locatization(123, 321);

const getLocation = (location: LocationInterface): string => {
    return `${location.latitude} ${location.longitude}`
}

console.log(getLocation(location))