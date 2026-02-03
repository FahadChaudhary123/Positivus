import { useForm } from "react-hook-form";
import "../global/ContactSection.css";

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      type: "sayHi",
    },
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <section className="contact">
      <div className="contact-header">
        <span className="badge">Contact Us</span>
        <p>Connect with Us: Let’s Discuss Your Digital Marketing Needs</p>
      </div>

      <div className="contact-card">
        <form className="form" onSubmit={handleSubmit(onSubmit)}>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="sayHi"
                {...register("type")}
              />
              <span className="dot" />
              Say Hi
            </label>

            <label>
              <input
                type="radio"
                value="quote"
                {...register("type")}
              />
              <span className="dot" />
              Get a Quote
            </label>
          </div>

          <label>Name</label>
          <input
            type="text"
            placeholder="Name"
            {...register("name", { required: "Name is required" })}
          />

          <label>Email*</label>
          <input
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
          />

          <label>Message*</label>
          <textarea
            placeholder="Message"
            {...register("message", {
              required: "Message is required",
              minLength: {
                value: 10,
                message: "Message must be at least 10 characters",
              },
            })}
          />

          <button type="submit">Send Message</button>
        </form>

        <div className="illustration">
          <div className="star black" />
          <div className="star green" />
        </div>
      </div>
    </section>
  );
}