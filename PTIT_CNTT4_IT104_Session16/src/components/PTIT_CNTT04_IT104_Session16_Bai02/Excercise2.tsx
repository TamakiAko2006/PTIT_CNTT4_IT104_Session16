import React, { Component } from "react";

interface LoginStatusState {
  isLoggedIn: boolean;
}

class LoginStatus extends Component<{}, LoginStatusState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }

  toggleLogin = () => {
    this.setState((prevState) => ({
      isLoggedIn: !prevState.isLoggedIn,
    }));
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>
          {isLoggedIn
            ? "Xin chào, User!"
            : "Vui lòng đăng nhập để tiếp tục."}
        </h2>
        <button
          onClick={this.toggleLogin}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: isLoggedIn ? "#f56565" : "#48bb78", 
            color: "#ffffff",
          }}
        >
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}

export default LoginStatus;
