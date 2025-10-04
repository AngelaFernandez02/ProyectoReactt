function Banner() {
  return (
    <div
      className="text-white text-center d-flex flex-column justify-content-center align-items-center mb-4"
      style={{
        backgroundImage:
          "url('https://qhdistribution.com/wp-content/uploads/2025/04/Fenty-beauty-wholesale-qhd.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "350px",
      }}
    >
      <h1 className="fw-bold">Fenty Beauty</h1>
      <p className="lead">Maquillaje para todos los tonos de piel</p>
      <button className="btn btn-dark btn-lg">Comprar ahora</button>
    </div>
  );
}

export default Banner;
