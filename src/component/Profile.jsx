const Profile = ({ data, setData }) => {
  const { name, age, email } = data;

  const handlechange = (e) => {
    const { name, value } = e.target;
    console.log("value", value);
    setData((prev) => ({
      ...prev,
      name: value,
    }));
  };

  return (
    <>
      <p>profile</p>
      <div>
        <label>Name</label>
        <input type="text" value={data.name} onChange={handlechange} />
      </div>
      <div>
        <label>age</label>
        <input type="text" value={age} />
      </div>
      <div>
        <label>email</label>
        <input type="text" value={email} />
      </div>
      {/* <table>
        <thead>
          <th>Name</th>
        </thead>
        <tbody>
          <tr>
            <td>{name}</td>
          </tr>
        </tbody>
      </table> */}
      {/* <p>{name}</p> */}
    </>
  );
};

export default Profile;
