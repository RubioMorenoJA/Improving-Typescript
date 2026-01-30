// My code

// interface CreditCard {
//     readonly method: "creditCard";
//     amount: number;
//     number: number;
//     cvv: number;
// }

// interface PayPal {
//     readonly method: "paypal";
//     amount: number;
//     email: string;
// }

// interface Crypto {
//     readonly method: "crypto";
//     amount: number;
//     walletAddress: string;
// }

// Teacher's suggestion

interface BasePayment {
    amount: number;
}
// inheritance
interface CreditCard extends BasePayment {
    readonly method: "creditCard";
    number: number;
    cvv: number;
}
// composition
type PayPal = BasePayment & { 
    readonly method: "paypal";
    email: string;
}

type Crypto = BasePayment & {
    readonly method: "crypto";
    walletAddress: string;
}

type PaymentMethod = CreditCard | PayPal | Crypto;

const processPayment = (paymentMethod: PaymentMethod): void => {
    console.log("\n")
    switch (paymentMethod.method) {
        case "creditCard":
            console.log(`CreditCard payment:
                number: ${paymentMethod.number}.
                cvv: ${paymentMethod.cvv}.`);
            break;
        case "paypal":
            console.log(`PayPal payment:
                email: ${paymentMethod.email}.`);
            break;
        case "crypto":
            console.log(`Crypto payment:
                walletAddress: ${paymentMethod.walletAddress}.`);
            break;
    }
    console.log(`The total amount is: ${paymentMethod.amount}.\n`)
}

const creditCard: CreditCard = {method: "creditCard", amount: 35, number: 123456789, cvv: 123}
const paypal: PayPal = {method: "paypal", amount: 40, email: "pope@mail.com"}
const crypto: Crypto = {method: "crypto", amount: 38, walletAddress: "A34F0EE2A5CCB1"}

processPayment(creditCard)
processPayment(paypal)
processPayment(crypto)