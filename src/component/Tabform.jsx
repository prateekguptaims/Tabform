import { useState } from "react";
import Interest from "./Interest";
import Profile from "./Profile";
import Settings from "./Settings";

const Tabform = () => {
  const [activetab, setActivetab] = useState(0);
  const [data, setData] = useState({
    name: "prateek",
    age: 28,
    email: "xyz@gail.com",
    address: "noida",
    interest: ["cricekt", "gaming", "Driving"],
    theme: ["dark"],
  });
  const tabs = [
    {
      name: "profile",
      component: Profile,
    },
    {
      name: "interest",
      component: Interest,
    },
    {
      name: "settings",
      component: Settings,
    },
  ];
  const Activetabcontent = tabs[activetab].component;
  console.log("active", Activetabcontent);
  const [error, setError] = useState({
    name: "please fill name",
    age: "please fill age",
    email: "please fill email",
  });

  const handletab = (i) => {
    // const { name, value } = e.target;
    console.log("tyui", i);
    setActivetab(i);
  };
  const handlenext = () => {
    if (activetab === 0) {
      const { name, age, email } = data;

      if (!name?.trim()) return alert("Name is required");
      if (!age) return alert("Age is required");
      if (!email?.trim()) return alert("Email is required");
    }

    if (activetab === 1) {
      if (!data.interest?.length) {
        return alert("Select at least one interest");
      }
    }

    setActivetab((prev) => prev + 1);
  };
  const handleprev = () => {
    setActivetab((prev) => prev - 1);
  };
  const handlesubmit = () => {
    setActivetab((prev) => prev - 1);
  };
  console.log("yyyyyyyy", activetab);
  return (
    <>
      <p>tabform</p>
      <div className="header-container">
        {tabs.map((e, i) => {
          return (
            <>
              <div className="heading" onClick={() => handletab(i)}>
                {e.name}
              </div>
            </>
          );
        })}
      </div>
      <div>
        <Activetabcontent data={data} setData={setData} error={error} />
      </div>
      <div className="btnflex ">
        <button className="mt-2" disabled={activetab == 0} onClick={handleprev}>
          prev
        </button>
        <button
          className="mt-2"
          disabled={activetab == tabs.length - 1}
          onClick={handlenext}
        >
          Next
        </button>
        {activetab === tabs.length - 1 && (
          <button className="mt-2" onClick={handlesubmit}>
            Submit
          </button>
        )}
      </div>
    </>
  );
};

export default Tabform;
