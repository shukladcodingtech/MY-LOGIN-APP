import { useForm } from "react-hook-form";

function Registration() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    alert(JSON.stringify(data, null, 4));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-yellow-100 shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Register Form</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}

          <input
            {...register("fullname", {
              required: "Full Name is required",
              pattern: {
                value: /^[A-Za-z ]+$/,
                message: "Only letters allowed",
              },
            })}
            placeholder="Full Name"
            className="w-full border p-2 rounded mb-2"
          />
          {errors.fullname && (
            <p className="text-red-500">{errors.fullname.message}</p>
          )}

          {/* Address */}
          <input
            {...register("address", { required: "Address is required" })}
            placeholder="Address"
            className="w-full border p-2 rounded mb-2"
          />
          {errors.address && (
            <p className="text-red-500">{errors.address.message}</p>
          )}

          {/* State */}
          <select
            {...register("state", { required: "State is required" })}
            className="w-full border p-2 rounded mb-2"
          >
            <option value="">Select state</option>
            <option value="UP">Uttar Pradesh</option>
            <option value="MH">Maharashtra</option>
            <option value="DL">Delhi</option>
          </select>
          {errors.state && (
            <p className="text-red-500">{errors.state.message}</p>
          )}

          {/* Pincode */}
          <input
            type="number"
            {...register("pincode", {
              required: "Pincode is required",
              pattern: {
                value: /^[1-9][0-9]{5}$/,
                message: "Enter valid 6-digit pincode",
              },
            })}
            placeholder="Pincode"
            className="w-full border p-2 rounded mb-2"
          />
          {errors.pincode && (
            <p className="text-red-500">{errors.pincode.message}</p>
          )}

          {/* Email */}
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })}
            placeholder="Email"
            className="w-full border p-2 rounded mb-2"
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}

          {/* Phone */}
          <input
            type="tel"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^(?:\+91|0)?[6-9]\d{9}$/,
                message: "Invalid phone number",
              },
            })}
            placeholder="Phone Number"
            className="w-full border p-2 rounded mb-2"
          />
          {errors.phone && (
            <p className="text-red-500">{errors.phone.message}</p>
          )}

          {/* Gender */}
          <select
            {...register("gender", { required: "Gender is required" })}
            className="w-full border p-2 rounded mb-2"
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          {errors.gender && (
            <p className="text-red-500">{errors.gender.message}</p>
          )}

          {/* Password */}
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "At least 8 characters",
              },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                message: "Must include uppercase, lowercase and a number",
              },
            })}
            placeholder="Password"
            className="w-full border p-2 rounded mb-2"
          />
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}

          {/* Confirm Password */}
          <input
            type="password"
            {...register("confirmPassword", {
              required: "Confirm Password is required",
              validate: (value, formValues) =>
                value === formValues.password || "Passwords do not match",
            })}
            placeholder="Confirm Password"
            className="w-full border p-2 rounded mb-4"
          />
          {errors.confirmPassword && (
            <p className="text-red-500">{errors.confirmPassword.message}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-pink-600 text-white p-2 rounded-lg"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Registration;
