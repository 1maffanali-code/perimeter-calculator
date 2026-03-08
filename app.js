var choice = prompt("Welcome to perimeter Calculator! \nPlease Enter your Choice.\n 1. Perimeter of a Rectangle.\n 2. Perimeter of a Triangle.\n 3. Perimeter of a Circle.\n 4. Perimeter of a Square.");
switch (choice) {
    case '1':
        var length = prompt("Enter the length: ");
        var width = prompt("Enter the width: ");
        var result = 2 * (length + width);
        alert("The Perimeter of the Rectangle is: " + result);
        break;
    case '2':
        var side1 = prompt("Enter the first side: ");
        var side2 = prompt("Enter the second side: ");
        var side3 = prompt("Enter the third side: ");
        var result = parseInt(side1) + parseInt(side2) + parseInt(side3);
        alert("The Perimeter of the Triangle is: " + result);
        break;
    case '3':
        var radius = prompt("Enter the radius: ");
        var result = 2 * 3.1416 * radius;
        alert("The Perimeter of the Circle is: " + result);
        break;
        case '4':
        var side = prompt("Enter the side: ");
        var result = 4 * side;
        alert("The Perimeter of the Square is: " + result);
        break;

 default:
        alert("Invalid Choice!Refresh the page and  please enter 1 , 2 or 3.");
}