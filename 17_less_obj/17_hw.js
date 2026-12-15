class AccountBank {
    constructor(firstName, lastName, yearOfBirth, id, residence, gender) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.yearOfBirth = yearOfBirth;
        this.id = id;
        this.residence = residence;
        this.balance = 0;
        this.history = [];
        if (gender !== "male" && gender !== "female") {
            console.error('Gender could be only male or female');
        }
        this.gender = gender;
    }

    msMrsAdr() {
        let msmrs = this.gender === 'female' ? 'Ms.' : 'Mrs.';
        return `${msmrs} ${this.firstName} ${this.lastName}`;
    }

    balanceAcc() {
        console.log(`${this.msMrsAdr()} , your account balance is: ${this.balance}ils`);
        return this.balance;
    }

    withdrawMoney(sum) {
        if (!typeof sum === "number" || !Number.isFinite(sum) || sum < 0) {
            console.log("Error!! Try again!");
            return false;
        }
        if (this.balance - sum < 0) {
            console.log("Not enough money!")
            return false;
        }
        if (sum > 5000) {
            console.log("The ammount exceeds the limit. Please speak to a bank empolyee!")
            return false;
        }
        this.balance -= sum;
        console.log(this.msMrsAdr(), "your withdrew from the account: ", sum, "ils.")
        this.history.push([`Deducted from your account: ${sum}ils.`]);
        return true;
    }

    depositMoney(sum) {
        if (!typeof sum === "number" || !Number.isFinite(sum) || sum < 0) {
            console.log("Error!! Try again!");
            return false;
        }
        this.balance += sum;
        console.log(this.msMrsAdr(), "You have topped up your account by the amount of ", sum, "ils.")
        this.history.push([`Account top-up with: ${sum}ils.`]);
        return true;
    }
    // printInfoClient(cl) {//this function is not called
    //     console.log(Object.keys(cl));
    //     return true;
    // }
    credit() {
        console.log('You have a chance to get 100000 on credit right now!');
        return true;
    }

}

const client1 = new AccountBank("Shlomo", "Artsie", "1984", "123654", "Tel Aviv", "male");

console.log(client1);
console.log(client1.balance);
console.log(client1.balanceAcc());
console.log(client1.withdrawMoney(10));
console.log(client1.depositMoney(150));
console.log(client1.balanceAcc());
console.log(client1.withdrawMoney(120));
console.log(client1.balanceAcc());
console.log(client1.history);
console.log(Object.hasOwn(client1, 'gender'));
console.log(Object.hasOwn(client1, 'genderr'));
console.log(client1.credit());
console.log(Object.keys(client1));
console.log(typeof client1.history);



