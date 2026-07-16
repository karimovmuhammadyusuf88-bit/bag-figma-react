import "./Newsletter.css";

import contactImg from "../../assets/images/image (10).png";

import logo1 from "../../assets/images/Company logo.png";
import logo2 from "../../assets/images/Company logo (1).png";
import logo3 from "../../assets/images/Company logo (2).png";
import logo4 from "../../assets/images/Company logo (3).png";

function Newsletter() {
  return (
    <>
      <section className="contact">
        <div className="container">

          <div className="contact-wrapper">

            <div className="contact-image">
              <img src={contactImg} alt="" />
            </div>

            <div className="contact-content">

              <h2>
                Lorem Ipsum Dolor Sit Amet
                <br />
                Adipiscing Elit.
              </h2>

              <form>

                <div className="input-group">

                  <input
                    type="text"
                    placeholder="Name"
                  />

                  <input
                    type="email"
                    placeholder="Email"
                  />

                </div>

                <input
                  className="address"
                  type="text"
                  placeholder="Address"
                />

                <label className="check">

                  <input type="checkbox" />

                  Lorem Ipsum Dolor Sit Amet.

                </label>

                <button>Join Now</button>

              </form>

            </div>

          </div>

          <div className="brands">

            <img src={logo1} alt="" />
            <img src={logo2} alt="" />
            <img src={logo3} alt="" />
            <img src={logo4} alt="" />

          </div>

        </div>
      </section>
    </>
  );
}

export default Newsletter;