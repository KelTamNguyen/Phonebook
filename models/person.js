const mongoose = require("mongoose");
mongoose.set("strictQuery", false);

const url = process.env.MONGODB_URI;

mongoose
  .connect(url, { family: 4 })
  .then((result) => console.log("connected to MongoDB"))
  .catch((error) => console.log("Error connecting to MongoDB", error.message));

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 3,
    required: true,
  },
  number: {
    type: String,
    minlength: 8,
    validate: {
      validator: function (v) {
        /*
         * ^ : Start of string
         * (?=.{8,}$) : Ensures the total length is at least 8 characters, including the hyphen.
         * \d{2,3} : First part must contain 2 or 3 digits.
         * - : required hyphen to split the phone number
         * \d+ : final half containing at least one digit
         * $ : end of string
         */
        const regex = /^(?=.{8,}$)\d{2,3}-\d+$/;
        return regex.test(v);
      },
      required: true,
    },
  },
});

personSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("Person", personSchema);
