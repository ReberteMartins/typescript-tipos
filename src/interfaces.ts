interface LocationMapInterface {
    readonly latitude: number,
    longitude: number
}

const getLocation = (location: LocationMapInterface): string => {
    return `${location.latitude} ${location.longitude}`
}

const location = {
    latitude: 123,
    longitude: 321
}

console.log(getLocation(location))

const location2: LocationMapInterface = {
    latitude: 123,
    longitude: 321
}
location2.longitude = 123;
console.log(getLocation(location2))