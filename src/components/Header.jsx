function Header({t}) {
  return (
    <header className="bg-black text-white p-4">
      <div className="container text-center">
        <p className="m-0 small">
        {t?.shipping}
        </p>
      </div>
    </header>
  );
}

export default Header;