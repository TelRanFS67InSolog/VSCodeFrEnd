// **1**
class Participantt{
    constructor(firstName, command, hobbies){
        this.firstName=firstName;
        this.command=command;
        this.hobbies=hobbies;
    }

    getInfo(){
        return `${this.firstName} :: ${this.command} :: ${this.hobbies}`;
    }
    
}

function printParticipant(obj){
        let{firstName,command,hobbies}=obj;
        console.log(firstName);
        console.log(command);
        const[h1,...rest]=hobbies;
        console.log(rest);
        rest[0]=5;
        console.log(rest);
        console.log(hobbies);
    
    }

const ptp1 = new Participantt("Elena", "housewife", ["embroidery", "baking", "reading", "fishing"])
const ptp2 = new Participantt("Olga", "bissiness", ["investments", "management", "networking", "business events"])
const ptp3 = new Participantt("Nana", "pensioner", ["reading", "travels", "baking", "family"])

console.log(ptp1.getInfo());
printParticipant(ptp1);
console.log(ptp2.getInfo());
printParticipant(ptp2);
console.log(ptp3.getInfo());
printParticipant(ptp3);


// **2**

let eventt={
    name: "New Year",
    point: "at Home",
    num_seats: 7
}

Object.defineProperty(eventt, "internalCode",{
    value: "bla-bla-bla",
    // configurable: true,
    // enumerable: false,
    // writable: false,
    // get (){
    //     throw new Error("Does not have read accsess!!!");
    // }
})

console.log(Object.getOwnPropertyDescriptor(eventt, "internalCode"));
console.log(eventt.internalCode);
eventt.internalCode="no";
console.log(eventt.internalCode);
console.log(Reflect.set(eventt, "internalCode"))
console.log(Reflect.deleteProperty(eventt, "internalCode"))

let obj1 = {
    prop1: "val1",
    prop2: "val2"
}
Object.preventExtensions(obj1);
obj1.prop3="val3";
console.log(obj1);

let obj2 = {
    proper1: "valu1",
    proper2: "valu2"
}
Object.seal(obj2);
obj2.proper3 = 'valu3';
console.log(obj2);
Reflect.deleteProperty(obj2, "proper1")
console.log(obj2);

let obj3 = {
    property1: "value1",
    property2: "value2"
}

Object.freeze(obj3);
Reflect.set(obj3, "property3", "value3")
console.log(obj3)
obj3.property1="WoW"
console.log(obj3);
console.log(Reflect.deleteProperty(obj3, 'property1'));


// ** 3 **

class Participant{
    constructor(id,namee,workshop){
        Object.defineProperty(this,"id",{
            value: id,
            writable: false,
            enumerable: true,
            configurable: false
        });
        this.namee = namee;
        this.workshop=workshop;
    }
}
class RegistrationDesk{
    constructor(){
        this.records = new Map();
        this.workshops = new Set();
}
    addRegistration({id, namee, workshop}){
        if(!id || !namee || !workshop){
            alert("You need to fill all fields!");
            console.log('You need to fill all fields!');
            return false;
        }

        if(this.records.has(id)){
            alert(`ID ${id} is allready exists`);
            console.log(`ID ${id} is allready exists`);
            return false;
        }
        const participant = new Participant(id,namee,workshop);
        this.records.set(id, participant);
        this.workshops.add(workshop);
        return true;
    }

    removeRegistration(id){
        if(!this.records.has(id)){
            alert(`PArticipant with ID ${id} is not found`);
            console.log(`PArticipant with ID ${id} is not found`);
            return false;
        }
        this.records.delete(id);
        this.workshops.clear();
        for(const participant of this.records.values()){
            this.workshops.add(participant.workshop);
        }
        alert(`participant with ID ${id} was deleted`);
        console.log(`participant with ID ${id} was deleted`);
        return true;
    }

    getDisplayData(){
        return {
            participants: [...this.records.values()],
            workshops: [...this.workshops]
        }
    }
}

const desk = new RegistrationDesk();

const form = document.getElementById("registration");
const idInput = document.getElementById("idInput");
const nameInput = document.getElementById("nameInput");
const workShInput = document.getElementById("workShInput");
//const button = document.getElementById("buttonB");
const participantsList = document.getElementById("participantsList");
const workshopslist = document.getElementById("workshopsList");

function render(){
    const {participants, workshops} = desk.getDisplayData();//destructure
    participantsList.innerHTML='';
    participants.forEach(({id,namee,workshop})=>{
        const li = document.createElement('li');
        li.textContent = `//${id}// ${namee} --- ${workshop}`;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Remove";
        delBtn.className='delete-btn';
        delBtn.addEventListener('click', ()=>{
            desk.removeRegistration(id);
            render();
        });

        li.appendChild(delBtn);
        participantsList.appendChild(li);
    });

    workshopslist.innerHTML='';
    workshops.forEach((workshop)=>{
        const li = document.createElement('li');
        li.textContent=workshop;
        workshopslist.appendChild(li);
    });
}

form.addEventListener('submit', (event)=>{
    event.preventDefault();

    const formData = {
        id: idInput.value.trim(),
        namee: nameInput.value.trim(),
        workshop: workShInput.value.trim()
    };

    if(!desk.addRegistration(formData)){
        return;
    }
    form.reset();
    render();
});

