import type { Point } from '@apestaartje/geometry/point/Point';

export class Mouse {
  private readonly _element: HTMLElement;
  private _position: Point;
  private _isPressed = false;
  private _boundingBox: DOMRect | undefined;

  get position(): Point {
    return this._position;
  }

  get isPressed(): boolean {
    return this._isPressed;
  }

  get boundingBox(): DOMRect {
    if (this._boundingBox === undefined) {
      this._boundingBox = this._element.getBoundingClientRect();

      window.addEventListener('resize', () => {
        this._boundingBox = this._element.getBoundingClientRect();
      });
    }

    return this._boundingBox;
  }

  public constructor(element: HTMLElement) {
    this._element = element;
    this._position = { x: 0, y: 0 };

    this.attachListeners();
  }

  private moveHandle(event: MouseEvent): void {
    this._position.x = event.clientX - this.boundingBox.left;
    this._position.y = event.clientY - this.boundingBox.top;
  }

  private mousedownHandle(): void {
    this._isPressed = true;
  }

  private mouseupHandle(): void {
    this._isPressed = false;
  }

  private attachListeners(): void {
    this._element.addEventListener('mousemove', this.moveHandle.bind(this));
    this._element.addEventListener('mouseenter', this.moveHandle.bind(this));
    this._element.addEventListener(
      'mousedown',
      this.mousedownHandle.bind(this),
    );
    this._element.addEventListener('mouseup', this.mouseupHandle.bind(this));
  }
}
