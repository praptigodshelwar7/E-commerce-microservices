    import { Link } from "react-router-dom";
    import { ShoppingBag, ArrowRight } from "lucide-react";

    export default function CustomerHome() {
      return (
        <section className="dashboard">
          <div className="heroCard genzyHero">
            <div className="heroTextBlock">
              <p className="eyebrow">GENZYFY STORE</p>
              <h1>Discover styles made for your everyday look.</h1>
              <p>
                Explore fresh products, choose your quantity and place orders easily.
              </p>

              <Link to="/customer/products" className="primaryBtn">
                Shop Now <ArrowRight size={18} />
              </Link>
            </div>

            <div className="heroVisual genzyVisual">
              <div className="bagCircle threeDBag">
                <ShoppingBag size={82} />
              </div>
            </div>
          </div>
        </section>
      );
    }