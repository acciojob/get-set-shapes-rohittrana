//complete this code
class Rectangle {
	Constructor(width , height){
		this._width=width;
		this.height= height;
		
	}
	get width(){
		return this._width;
	}
	get height(){
		return this._height;
	}
	getArea(){
		return this.width*this.height;
	}
}

class Square extends Rectangle {
	Constructor(side){
		super(side,side);
	}
	getPerimeter(){
		return this.width*4;
	}
}

// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;
