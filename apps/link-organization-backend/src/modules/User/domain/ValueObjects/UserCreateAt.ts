// Value - Object: 
// * atributos de nuestra clase donde podemos setearle attributos concretos
// * pueden tener validaciones particulares
// * nos da validaciones in tiempo de instanciación 
//      -> cada object tendrá su validación y nos ayudan a mantener la integridad de los datos 
export class UserCreateAt {
    value: Date;

    constructor(value: Date) {
        this.value = value;
        this.ensureIsValid();
    }

    private ensureIsValid() {
        if (this.value > new Date()) {
            throw new Error('UserCreateAt must be in the past');
        }
    }
}