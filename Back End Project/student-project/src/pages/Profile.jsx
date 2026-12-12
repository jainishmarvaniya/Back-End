import { useState, useEffect } from "react";

function Profile() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("profileData");
    return saved
      ? JSON.parse(saved)
      : {
          edit: false,
          name: "Rahul Sharma",
          email: "rahul@gmail.com",
          mobile: "9876543210",
          photo: "",
        };
  });

  const [tempData, setTempData] = useState(data);

  useEffect(() => {
    localStorage.setItem("profileData", JSON.stringify(data));
  }, [data]);

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        setTempData({ ...tempData, photo: reader.result });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const saveChanges = () => {
    setData({ ...tempData, edit: false });
  };

  const cancelChanges = () => {
    setTempData(data);
    setData({ ...data, edit: false });
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div
        className="card shadow-lg border-0"
        style={{ width: "520px", borderRadius: "18px" }}
      >
  
        <div
          className="text-white text-center p-4"
          style={{
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            borderTopLeftRadius: "18px",
            borderTopRightRadius: "18px",
          }}
        >
          <h4 className="fw-bold mb-1">👤 User Profile</h4>
          <small>Manage your personal details</small>
        </div>


        <div className="card-body p-4">

          <div className="text-center mb-4">
            <div className="position-relative d-inline-block">
              <img
                src={tempData.photo || "https://via.placeholder.com/150"}
                alt="profile"
                className="rounded-circle shadow-lg"
                width="90"
                height="160"
                style={{
                  objectFit: "cover",
                  border: "4px solid #fff",
                  transition: "transform 0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.target.style.transform = "scale(1.05)")
                }
                onMouseOut={(e) =>
                  (e.target.style.transform = "scale(1)")
                }
              />
            </div>

            {data.edit && (
              <input
                type="file"
                accept="image/*"
                className="form-control mt-3"
                onChange={handlePhotoChange}
              />
            )}
          </div>

     
          <div className="mb-3">
            <label className="form-label fw-semibold">👨‍🎓 Full Name</label>
            <input
              className="form-control"
              value={tempData.name}
              disabled={!data.edit}
              onChange={(e) =>
                setTempData({ ...tempData, name: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">📧 Email</label>
            <input
              className="form-control"
              value={tempData.email}
              disabled={!data.edit}
              onChange={(e) =>
                setTempData({ ...tempData, email: e.target.value })
              }
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">📱 Mobile</label>
            <input
              className="form-control"
              value={tempData.mobile}
              disabled={!data.edit}
              onChange={(e) =>
                setTempData({ ...tempData, mobile: e.target.value })
              }
            />
          </div>

          <div className="text-center">
            {!data.edit ? (
              <button
                className="btn btn-primary px-4"
                onClick={() => setData({ ...data, edit: true })}
              >
                ✏️ Edit Profile
              </button>
            ) : (
              <>
                <button
                  className="btn btn-success me-2 px-4"
                  onClick={saveChanges}
                >
                  💾 Save
                </button>
                <button
                  className="btn btn-outline-secondary px-4"
                  onClick={cancelChanges}
                >
                  ❌ Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
