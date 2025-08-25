import React, { Component } from "react";

type InitState = {
  userName: string;
  email: string;
  age: string;
  error: string;
  isCheck: boolean;
};

export default class UserForm extends Component<object, InitState> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: "",
      email: "",
      age: "",
      error: "",
      isCheck: false,
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
    } as Pick<InitState, keyof InitState>);
  };

  send = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const { userName, email, age } = this.state;

    if (userName.trim() === "") {
      this.setState({ error: "Không được để trống tên đăng nhập" });
      return;
    }
    if (email === "" || !email.includes("@") || !email.endsWith(".com")) {
      this.setState({ error: "Email không hợp lệ hoặc không được để trống" });
      return;
    }
    if (Number(age) <= 0 || isNaN(Number(age))) {
      this.setState({ error: "Tuổi không hợp lệ" });
      return;
    }

    this.setState({ isCheck: true, error: "" });
  };

  close = () => {
    this.setState({
      userName: "",
      email: "",
      age: "",
      error: "",
      isCheck: false,
    });
  };

  render() {
    const { userName, email, age, error, isCheck } = this.state;

    return (
      <div>
        <form>
          <input
            type="text"
            placeholder="Tên"
            onChange={this.handleChange}
            name="userName"
            value={userName}
          />
          <br />
          <input
            type="text"
            placeholder="Email"
            onChange={this.handleChange}
            name="email"
            value={email}
          />
          <br />
          <input
            type="text"
            placeholder="Tuổi"
            onChange={this.handleChange}
            name="age"
            value={age}
          />
          <br />
          {error && <p style={{ color: "red" }}>{error}</p>}
          <button type="button" onClick={this.send}>
            Gửi
          </button>
          <button type="button" onClick={this.close}>
            Xóa tất cả
          </button>
        </form>

        {isCheck && (
          <div style={{ marginTop: "20px", border: "1px solid gray", padding: "10px" }}>
            <h3>Thông tin đăng nhập</h3>
            <p>Họ tên: {userName}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}
