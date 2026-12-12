// prog 1: Create an EventEmitter instance, Register an event "greet" and print a message when 
// triggered. Fire that event manually using .emit().

const EventEmitter= require('events');

const emitter= new EventEmitter();

emitter.on("greet",()=>{
     console.log("this is greet event");
})

emitter.emit("greet");

setInterval(()=>{
    emitter.emit("tick");
},3000);

emitter.on("tick",()=>{
     console.log("this is tick event");
})

