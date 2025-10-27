// Value - Object: 
// * atributos de nuestra clase donde podemos setearle attributos concretos
// * pueden tener validaciones particulares
// * nos da validaciones in tiempo de instanciación 
//      -> cada object tendrá su validación y nos ayudan a mantener la integridad de los datos 
export class UserId {
    value: string;

    constructor(value: string) {
        this.value = value;
        this.ensureIsValid();
    }

    private ensureIsValid() {
        if (this.value.length < 5) {
            throw new Error('UserId must be at least 5 characters long');
        }
    }
}