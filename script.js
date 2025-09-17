const { useState, useEffect } = React;

// Sticky Navbar with scroll effect
function Navbar({ toggleDarkMode, darkMode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo">Aurum Haven</div>
      <ul>
        <li>
          <a href="#hero">Home</a>
        </li>
        <li>
          <a href="#rooms">Rooms</a>
        </li>
        <li>
          <a href="#booking">Book</a>
        </li>
        <li>
          <button onClick={toggleDarkMode} className="toggle-darkmode">
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </li>
      </ul>
    </nav>
  );
}

// Hero Section with static background and video link
function Hero() {
  function openVideo() {
    window.open("https://youtu.be/cdKx1Zv3YKs?si=UxssDACI6gF-dlHv", "_blank");
  }

  return (
    <section
      id="hero"
      className="hero"
      role="banner"
      style={{
        backgroundImage:
          "url('https://via.placeholder.com/1200x800/ffd700/000000?text=Aurum+Haven+Hero')",
      }}
    >
      <div className="hero-content">
        <h1>Experience Luxury at Aurum Haven</h1>
        <p>Where elegance meets comfort in perfect harmony.</p>
        <button className="cta-btn" onClick={openVideo}>
          Watch Video
        </button>
      </div>
    </section>
  );
}

// Room Card Component - uses the mainImage for the preview above prices
function RoomCard({ room, onClick }) {
  return (
    <div
      className="room-card"
      onClick={() => onClick(room)}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === "Enter") onClick(room);
      }}
    >
      <img
        src={room.mainImage}
        alt={room.name}
        style={{ objectFit: "cover", width: "100%", height: "200px" }}
      />
      <div className="room-card-content">
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        <div className="price">${room.price} / night</div>
      </div>
    </div>
  );
}

// Carousel Component
function Carousel({ images }) {
  const [current, setCurrent] = useState(0);
  const length = images.length;

  function next() {
    setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
  }

  function prev() {
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
  }

  return (
    <div className="carousel" aria-label="Room image carousel">
      <button
        className="carousel-button prev"
        onClick={prev}
        aria-label="Previous image"
      >
        &lt;
      </button>
      <div
        className="carousel-images"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, idx) => (
          <img key={idx} src={img} alt={`Slide ${idx + 1}`} draggable={false} />
        ))}
      </div>
      <button
        className="carousel-button next"
        onClick={next}
        aria-label="Next image"
      >
        &gt;
      </button>
    </div>
  );
}

// Modal for room details
function Modal({ room, onClose }) {
  if (!room) return null;

  return (
    <div
      className="modal-overlay active"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        <img
          src={room.mainImage}
          alt={room.name}
          style={{ width: "100%", height: "auto" }}
        />
        <h3 id="modal-title">{room.name}</h3>
        <p id="modal-desc">{room.description}</p>
        <p>
          <strong>Price:</strong> ${room.price} per night
        </p>
        <p>
          <strong>Capacity:</strong> {room.capacity} guests
        </p>
      </div>
    </div>
  );
}

// Booking Form
function BookingForm({ rooms }) {
  const [formData, setFormData] = useState({
    checkin: "",
    checkout: "",
    roomType: rooms[0].name,
  });
  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);

  function validate() {
    const newErrors = {};
    if (!formData.checkin) newErrors.checkin = "Check-in date is required.";
    if (!formData.checkout) newErrors.checkout = "Check-out date is required.";
    if (formData.checkin && formData.checkout) {
      if (new Date(formData.checkin) >= new Date(formData.checkout)) {
        newErrors.checkout = "Check-out date must be after check-in date.";
      }
    }
    if (!formData.roomType) newErrors.roomType = "Please select a room type.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validate()) {
      setSubmitSuccess(true);
      alert(
        `Booking successful for ${formData.roomType} from ${formData.checkin} to ${formData.checkout}.`
      );
      setFormData({ checkin: "", checkout: "", roomType: rooms[0].name });
      setErrors({});
    } else {
      setSubmitSuccess(false);
    }
  }

  return (
    <section id="booking" className="booking-form">
      <h2>Book Your Stay</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="checkin">Check-in Date</label>
        <input
          type="date"
          name="checkin"
          id="checkin"
          value={formData.checkin}
          onChange={handleChange}
        />
        {errors.checkin && <div className="error-msg">{errors.checkin}</div>}

        <label htmlFor="checkout">Check-out Date</label>
        <input
          type="date"
          name="checkout"
          id="checkout"
          value={formData.checkout}
          onChange={handleChange}
        />
        {errors.checkout && <div className="error-msg">{errors.checkout}</div>}

        <label htmlFor="roomType">Room Type</label>
        <select
          name="roomType"
          id="roomType"
          value={formData.roomType}
          onChange={handleChange}
        >
          {rooms.map((room) => (
            <option key={room.id} value={room.name}>
              {room.name}
            </option>
          ))}
        </select>
        {errors.roomType && <div className="error-msg">{errors.roomType}</div>}

        <button type="submit">Reserve Now</button>
      </form>
    </section>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [modalRoom, setModalRoom] = useState(null);

  const rooms = [
    {
      id: 1,
      name: "Aurum Suite",
      description:
        "A lavish suite with stunning views, premium amenities, and personalized services.",
      price: 499,
      capacity: 4,
      mainImage:
        "https://i.postimg.cc/hGmXPcrJ/most-expensive-hotels-atlantis-the-royal-dubai-luxe-digital-780x520.jpg",
      carouselImages: [
        "https://i.postimg.cc/hGT15BVb/3d-rendering-beautiful-luxury-bedroom-suite-in-hotel-with-tv.jpg",
        "https://i.postimg.cc/tgNV6Chf/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck-1258-111483.jpg",
        "https://i.postimg.cc/Zq4WJt1L/premium-photo-1661879252375-7c1db1932572-fm-jpg-q-60-w-3000-ixlib-rb-4-1.jpg",
      ],
    },
    {
      id: 2,
      name: "Golden Deluxe",
      description: "Elegant deluxe room with gold accents and premium comfort.",
      price: 299,
      capacity: 2,
      mainImage:
        "https://i.postimg.cc/2jGV5H4x/bo-anh1-Golden-classic-king.jpg",
      carouselImages: [
        "https://i.postimg.cc/ncmKzxP8/bo-anh1-Golden-classic-twin.jpg",
        "https://i.postimg.cc/xC7HfpGT/46532671.jpg",
        "https://i.postimg.cc/8CZhM1vZ/deluxe-room-2.jpg",
      ],
    },
    {
      id: 3,
      name: "Haven Room",
      description:
        "Cozy room designed for peaceful stays with all modern amenities.",
      price: 199,
      capacity: 2,
      mainImage:
        "https://i.postimg.cc/3w2wQ98m/most-expensive-hotels-luxe-digital-1-1200x600.jpg",
      carouselImages: [
        "https://i.postimg.cc/rwJW28fq/THE-BVLGARI-VILLA-THE-BVLGARI-RESORT-DUBAI-USA.jpg",
        "https://i.postimg.cc/x8v8GR79/atr-royalmansion-bedroom2-mr.jpg",
        "https://i.postimg.cc/wTFT67Y4/140211172547-expensive-hotel-rooms-shahi-mahal-jaipur-india.jpg",
      ],
    },
  ];

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  return (
    <>
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      <Hero />

      <section id="rooms" className="rooms">
        <h2>Our Rooms</h2>
        <Carousel images={rooms.flatMap((r) => r.carouselImages)} />
        <div className="room-cards">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} onClick={setModalRoom} />
          ))}
        </div>
      </section>

      <BookingForm rooms={rooms} />

      {modalRoom && (
        <Modal room={modalRoom} onClose={() => setModalRoom(null)} />
      )}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
