class TestUtils {
    static generateRandomString(length) {
      const lowercase = "abcdefghijklmnopqrstuvwxyz";
      const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const numbers = "0123456789";
      const allChars = lowercase + uppercase + numbers;
  
      const password = new Array(length);
      const random = Math.random; // Use Math.random() for simplicity
  
      // Ensure the string has at least one lowercase, one uppercase, and one number
      password[0] = lowercase.charAt(Math.floor(random() * lowercase.length));
      password[1] = uppercase.charAt(Math.floor(random() * uppercase.length));
      password[2] = numbers.charAt(Math.floor(random() * numbers.length));
  
      // Fill the rest of the string with random characters from all categories
      for (let i = 3; i < length; i++) {
        password[i] = allChars.charAt(Math.floor(random() * allChars.length));
      }
  
      // Shuffle the array to make the string random
      TestUtils.shuffleArray(password, random);
  
      return password.join("");
    }
  
    // Helper function to shuffle the character array randomly
    static shuffleArray(array, random) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; // Destructuring swap
      }
    }
  }
  
  module.exports = TestUtils;