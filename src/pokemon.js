class Pokemon {
  static allPokemon = [];

  #health;

  #level;

  constructor(name, type) {
    this.name = name;
    this.type = type;
    this.#health = 100;
    this.#level = 1;
    Pokemon.allPokemon.push(this);
  }

  getHealth() {
    return this.#health;
  }

  getLevel() {
    return this.#level;
  }

  levelUp() {
    this.#health += 10;
    this.#level++;
    return `${this.name} leveled up to level ${this.#level}!`;
  }

  isFainted() {
    if (this.#health === 0 || this.#health < 0) {
      return true;
    }
    return false;
  }

  attack(targetPokemon) {
    targetPokemon.#health -= (this.#level * 10);
    return `${this.name} attacked ${targetPokemon.name}!`;
  }

  static getTotalPokemon() {
    return Pokemon.allPokemon.length;
  }

  static findByName(name) {
    return this.allPokemon.find((pokemon) => pokemon.name === name);
  }
}

// TEST YOUR CODE HERE

// DO NOT REMOVE
module.exports = { Pokemon };
