# Section 2 — Short Response

Write your responses directly in this file. Follow markdown formatting guidelines. Check the rubric.md file to see how your short responses will be graded.

As a quick guide, check the following before submitting:

- [] Answered all parts of every question
- [] No typos or grammar mistakes (use grammarly!)
- [] Accurately uses relevant technical terminology
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Responses are concise and easy to comprehend

---

## Question 1

In your own words, explain what does _encapsulation_ refer to? Why is this concept beneficial when programming?

Provide a code snippet to illustrate _encapsulation_.

## Response 1

**Encapsulation** is when a programmer stores data and its functionality in the same place. This is because programmers want to _group up_ data that might be similar or affect the same things. This not only makes it easier to figure out potential errors in your code through **separation of concerns**, but it also "hides" data that might be sensitive or important for the program to run, protecting your code from being easily accessible and altered.

---

Example:

```js
class Person {
  constructor(name, age, location) {
    this.name = name;
    this.age = age;
    this.location = location;
  }

  getPersonName() {
    return this.name;
  }

  getPersonAge() {
    return this.age;
  }

  getPersonLocation() {
    return this.location;
  }

  greet() {
    return `Hello! My name is ${super.getPersonName()}.`;
  }
}
```

In the example above, all the data that refers to the `Person` instance is all within the class. This allows the programmer to easily review their code and run diagnostics on errors.

## Question 2

Explain what the `this` keyword is. Why is the `this` keyword useful?

In the code snippet below, what does `this` refer to?

```js
class Counter {
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count++;
  }
}

const counterA = new Counter();
const counterB = new Counter();

counterA.increment();
counterA.increment();
counterA.increment();

counterB.increment();

console.log(counterA.count);
console.log(counterB.count);
```

## Response 2

The `this` keyword points to, or _refers to_ the object that the `this` keyword was used in. In this example, the `this.count` refers to the count variable that was initialized in the `Counter` object. If we did something like `count++` in this object without using `this`, we would not be accessing the count variable in this object. The **_EXCEPTION_** is when the this keyword is used inside of a JS ES6 **arrow function declaration**. In this case, the `this` keyword refers to the **parent function's scope**.

---

## Question 3

In your own words, explain what **polymorphism** means in OOP. Provide an example in code that demonstrates polymorphism.

## Response 3

**Polymorphism** is when a programmer reuses a method that was previously declared, but with _different functionality_. This allows programmers to **slightly alter the method functionality** to better fit the current use, while still maintaining the functionality of the original method.

---

Example:

```js
class Door {
  constructor(material, size, num) {
    this.material = material;
    this.size = size;
    this.num = num;
  }

  open() {
    return `The door swings open`;
  }

  getSize() {
    return `The door is ${this.size} feet tall.`;
  }
}

class WoodenDoor extends Door {
  constructor(size, num) {
    super(size, num);
    this.material = `wood`;
  }

  open() {
    return `${super.open()} with a creak`;
  }

  knock(number) {
    return `Knocked on the door, ${number} time(s)`;
  }
}

class GlassDoor extends Door {
  constructor(size, num) {
    super(size, num);
    this.material = `glass`;
    this.isSeeThrough = true;
  }

  open() {
    return `Carefully opened the door(s)`;
  }

  peekThrough() {
    return `Looking through the glass`;
  }

  knock() {
    return `Please don't do that.`;
  }
}
```

In this example, all three door classes have the `open()` method, however, they all return something _different_. The `open()` method still works for each class, but because we want a different output depending on the class it's invoked in, we can use **polymorphism** to alter the message being returned while **still using the _same method_**.

## Question 4

You're building a game where players can raise different digital pets: Cats, Dogs, and Birds. All pets have have a `name`, `energy` level, and `happiness` level and can all `sleep`. Cats have the ability to `hunt`, dogs have the ability to `chase`, and birds have the ability to `fly`.

**Part A:** Describe in words how you would use inheritance to organize these classes.

**Part B:** Explain one advantage of using inheritance here instead of creating three completely separate classes.

## Response 4

### Part A:

You can use **inheritance** in this example by creating a `Pet` **superclass** that takes in a `name`, `energy` level, and `happiness` level in the `constructor()`. The `Pet` superclass will have the `sleep()` method which will be _passed down to any subclasses of the superclass_.

### Part B:

Using **inheritance** is better than creating three separate classes because the`Cat`, `Dog`, and `Bird` classes all share **properties** and the **`sleep()` method**. Instead of having to define the properties and method every single time, we can just **_inherit them from the superclass_**, which allows us to be more efficient with our code.
