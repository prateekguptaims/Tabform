const Interest = ({ data, setData }) => {
  const { interest } = data;
  const handleclick = (e) => {
    const { name, value, checked } = e.target;
    setData((prev) => ({
      ...prev,
      interest: checked
        ? [...prev.interest, name] // ✅ add
        : prev.interest.filter((item) => item !== name), // ❌ remove
    }));
  };
  return (
    <>
      <p>interest</p>
      <div>
        <div>
          <input
            type="checkbox"
            name="cricekt"
            checked={interest.includes("cricekt")}
            onClick={handleclick}
          />
          cricket
        </div>
        <div>
          <input
            type="checkbox"
            name="gaming"
            checked={interest.includes("gaming")}
            onClick={handleclick}
          />
          gaming
        </div>
        <div>
          <input
            type="checkbox"
            name="chess"
            checked={interest.includes("chess")}
            onClick={handleclick}
          />
          Chess
        </div>
      </div>
    </>
  );
};

export default Interest;
