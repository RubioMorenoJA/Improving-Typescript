interface Circle {
    readonly kind: "circle";
    radius: number;
}

interface Rectangle {
    readonly kind: "rectangle";
    width: number;
    height: number;
}

type Shape = Circle | Rectangle;

const createCircle = (radius: number): Circle => {
    return { kind: "circle", radius: radius };
}

const createRectangle = (width: number, height: number): Rectangle => {
    return { kind: "rectangle", width: width, height: height };
}

const circleArea = (circle: Circle): number => {
    return (circle.radius ** 2) * Math.PI;
}

const rectagleArea = (rectagle: Rectangle): number => {
    return rectagle.width * rectagle.height;
}

const calculateArea = (shape: Shape): number => {
    let area: number;
    switch (shape.kind) {
        case "circle":
            return circleArea(shape);
        case "rectangle":
            return rectagleArea(shape);
        default:
            const _ex: never = shape;
            return _ex;
    }
}

console.log(`Circle area: ${calculateArea(createCircle(5))}`);
console.log(`Rectangle area: ${calculateArea(createRectangle(2, 3))}`);
// console.log(`Error: ${calculateArea(3)}`);