import { CloseOutlined, DownOutlined, MenuOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const items = [
    {
      label: (
        <a target="_blank" rel="noopener noreferrer">
          Uzbek
        </a>
      ),
      key: "0",
    },
    {
      label: (
        <a target="_blank" rel="noopener noreferrer">
          Русский
        </a>
      ),
      key: "1",
    },
  ];
  return (
    <div>
      <div className="w-[90%] m-auto p-4 items-center flex justify-between max-[1000px]:w-full">
        <Link to={"/"}>
          <h1 className="font1 text-[35px] text-[#000000]">
            Brit<span className="text-[#949494]">lex</span>
          </h1>
        </Link>
        <div>
          <ul className="max-[700px]:hidden flex itmes-center gap-8 text-[17px] font1 text-[#263238] relative ">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                isActive ? "border-b-2 scale-110 text-[#837676]" : ""
              }
            >
              Home
            </NavLink>
            <NavLink
              to={"/skils"}
              className={({ isActive }) =>
                isActive ? "border-b-2 scale-110 text-[#837676]" : ""
              }
            >
              Skills
            </NavLink>
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                isActive ? "border-b-2 scale-110 text-[#837676]" : ""
              }
            >
              About-Us
            </NavLink>
            <NavLink
              to={"/pring"}
              className={({ isActive }) =>
                isActive ? "border-b-2 scale-110 text-[#837676]" : ""
              }
            >
              Pricing
            </NavLink>
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                isActive ? "border-b-2 scale-110 text-[#837676]" : ""
              }
            >
              Contacts
            </NavLink>
          </ul>
        </div>
        <div className="flex items-center gap-5">
          <Dropdown menu={{ items }} trigger={["click"]}>
            <a onClick={(e) => e.preventDefault()}>
              <Space>
                Englsh
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>
          <button onClick={() => setOpen(true)} className="min-[700px]:hidden">
            <MenuOutlined className="!text-black text-2xl" />
          </button>
          <button className="max-[700px]:hidden p-3 pl-11 pr-11 rounded-[5px] border-2 hover:bg-[black] hover:border-amber-50 transition-all cursor-pointer active:bg-white active:text-[black] hover:text-white">
            Let’s Talk
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed w-full h-[100vh] bg-amber-50 z-10 top-0 p-10 pt-3">
          <div className="relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-0 right-0 text-2xl"
            >
              <CloseOutlined />
            </button>
            <div className="pt-10">
              {" "}
              <ul className="flex flex-col pl-10 pr-10 itmes-center gap-8 text-[17px] font1 text-[#263238] relative ">
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/"}
                  className={({ isActive }) =>
                    isActive ? "border-b-2 scale-110 text-[#837676]" : ""
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/skils"}
                  className={({ isActive }) =>
                    isActive ? "border-b-2 scale-110 text-[#837676]" : ""
                  }
                >
                  Skills
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/about"}
                  className={({ isActive }) =>
                    isActive ? "border-b-2 scale-110 text-[#837676]" : ""
                  }
                >
                  About-Us
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/pring"}
                  className={({ isActive }) =>
                    isActive ? "border-b-2 scale-110 text-[#837676]" : ""
                  }
                >
                  Pricing
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/contact"}
                  className={({ isActive }) =>
                    isActive ? "border-b-2 scale-110 text-[#837676]" : ""
                  }
                >
                  Contacts
                </NavLink>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
