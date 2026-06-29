function anything<T>(arg: T): T {
  console.log(arg)
  return arg
}

// console.log(anything<string>('checking'))

// console.log(anything<number>(123))

function greet(name: string): string {
  return 123 + name
}

// console.log(greet('42'))

interface User {
  name: string
  city: string
}

interface NewUser extends User {
  age: Number
}

type newName = String | undefined

function printUser(user: User): void {
  console.log(user.name + " " + user.city)
}

printUser({ name: "dummy name", city: "dummy city" })

// class Animal {
//   protected name: string
//   constructor(name: string) {
//     this.name = name
//   }

//   getAnimal() {
//     console.log(this.name)
//   }
// }

// let a = new Animal('Cat')

// a.getAnimal()

function dummy(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  console.log(target, "---", propertyKey, "----", descriptor)
  const className = target.constructor.name
  const parent = Object.getPrototypeOf(target)
  console.log(parent, "PARENT")
  if (!parent || !parent.hasOwnProperty(propertyKey)) {
    throw new Error(
      `Method "${propertyKey}" does not override any method of the base class in ${className}`,
    )
  }
}

class Animal {
  speak() {
    console.log("Animal speaks")
  }
}

class Dog extends Animal {
  speak(name: string) {
    console.log("Dog barks")
  }

  override run() {
    console.log("Dog runs")
  }
}

const d = new Dog()
d.speak()
