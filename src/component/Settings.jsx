const Settings = ({ data, setData }) => {
  const { theme } = data;
  const handleclick = (e) => {
    const { name } = e.target;
    setData((prev) => ({ ...prev, theme: name }));
  };

  return (
    <>
      <p>settings</p>
      <div>
        <div>
          <input
            type="radio"
            name="dark"
            checked={theme === "dark"}
            onChange={handleclick}
          />
          dark
        </div>
        <div>
          <input
            type="radio"
            name="light"
            checked={theme === "light"}
            onChange={handleclick}
          />
          light
        </div>
      </div>
    </>
  );
};

export default Settings;
