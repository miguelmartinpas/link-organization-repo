// Value - Object: 
// * atributos de nuestra clase donde podemos setearle attributos concretos
// * pueden tener validaciones particulares
// * nos da validaciones in tiempo de instanciación 
//      -> cada object tendrá su validación y nos ayudan a mantener la integridad de los datos 
export class UserEmail {
    value: string;

    constructor(value: string) {
        this.value = value;
        this.ensureIsValid();
    }

    private ensureIsValid() {
        if (!this.value.includes('@') || !this.value.includes('.')) {
            throw new Error('UserEmail must be a valid email address');
        }
    }
}