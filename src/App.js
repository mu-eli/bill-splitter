import { useState, useEffect } from "react";
import "./index.css";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(
    function () {
      const mediaQuery = window.matchMedia(query);

      function handleChange(e) {
        setMatches(e.matches);
      }

      mediaQuery.addEventListener("change", handleChange);

      return () => mediaQuery.removeEventListener("change", handleChange);
    },
    [query],
  );

  return matches;
}

export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  const isMobile = useMediaQuery("(max-width: 480px)");

  function handleShowAddFriend() {
    setShowAddFriend((showAddFriend) => !showAddFriend);
  }

  function handleAddFriend(newFriend) {
    setFriends((friends) => [...friends, newFriend]);
    setShowAddFriend(false);
  }

  function handleSelection(friend) {
    setSelectedFriend((curFriend) =>
      curFriend?.id === friend.id ? null : friend,
    );
    setShowAddFriend(false);
  }

  function handleSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend,
      ),
    );
    setSelectedFriend(null);
  }

  return (
    <div className="page">
      <Heading />
      <div className="container">
        <div className="sidebar">
          <FriendList
            friends={friends}
            onSelection={handleSelection}
            selectedFriend={selectedFriend}
            isMobile={isMobile}
            onSplitBill={handleSplitBill}
            headerAction={
              <Button
                className={`btn-header-toggle ${showAddFriend ? "is-open" : ""}`}
                onClick={handleShowAddFriend}
              >
                {showAddFriend ? "Close" : "+ Add friend"}
              </Button>
            }
          />
          {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}
          <Button
            className={showAddFriend ? "btn-close-form" : "btn-show-form"}
            onClick={handleShowAddFriend}
          >
            {showAddFriend ? "Close" : "+ Add friend"}
          </Button>
        </div>
        {!isMobile &&
          (selectedFriend ? (
            <FormSplitBill
              selectedFriend={selectedFriend}
              onSplitBill={handleSplitBill}
              key={selectedFriend.id}
            />
          ) : (
            <NoFriendSelected />
          ))}
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="header">
      <div className="logo-container">
        <img src="/icons/bill.svg" alt="" className="logo" />
      </div>
      <div className="header-text">
        <h1>Split Bill</h1>
        <p>Keep track of who owes whom after eating out.</p>
      </div>
    </div>
  );
}

function Button({ children, onClick, className }) {
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

function FriendList({
  friends,
  onSelection,
  selectedFriend,
  headerAction,
  onSplitBill,
  isMobile,
}) {
  return (
    <div className="list-container">
      <div className="num-box">
        <p className="num-text">Friends</p>
        <p className="num">{friends.length}</p>
        {headerAction}
      </div>

      <ul className="list">
        {friends.map((friend) => (
          <Friend
            friend={friend}
            key={friend.id}
            onSelection={onSelection}
            selectedFriend={selectedFriend}
            onSplitBill={onSplitBill}
            isMobile={isMobile}
          />
        ))}
      </ul>
    </div>
  );
}

function Friend({
  friend,
  onSelection,
  selectedFriend,
  onSplitBill,
  isMobile,
}) {
  const isSelected = selectedFriend?.id === friend.id;

  return (
    <li className={`friend-list ${isSelected ? "selected" : ""}`}>
      <img src={friend.image} alt="" className="friend-img" />
      <div>
        <h3>{friend.name}</h3>
        {friend.balance > 0 && (
          <p className="balance-text green">
            {friend.name} owes you €{friend.balance}
          </p>
        )}
        {friend.balance < 0 && (
          <p className="balance-text red">
            You owe {friend.name} €{Math.abs(friend.balance)}
          </p>
        )}
        {friend.balance === 0 && (
          <p className="balance-text even">You and {friend.name} are even</p>
        )}
      </div>
      <Button
        className={`btn-select ${isSelected ? "btn-selected" : ""}`}
        onClick={() => onSelection(friend)}
      >
        {isSelected ? "Close" : "Select"}
      </Button>
      {isMobile && isSelected && (
        <FormSplitBill
          selectedFriend={selectedFriend}
          onSplitBill={onSplitBill}
          inline
        />
      )}
    </li>
  );
}

function FormAddFriend({ onAddFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !image.trim()) return;

    const id = crypto.randomUUID();

    const newFriend = {
      id,
      name: name.trim(),
      image: `${image}?u=${id}`,
      balance: 0,
    };

    onAddFriend(newFriend);

    setName("");
    setImage("https://i.pravatar.cc/48");
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <p className="add-friend">Add a friend</p>
      <label htmlFor="name" className="add-friend-label">
        Friend's name
      </label>
      <input
        type="text"
        value={name}
        id="name"
        className="add-friend-input"
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="image-url" className="add-friend-label">
        Image URL
      </label>
      <input
        type="text"
        value={image}
        id="image-url"
        className="add-friend-input"
        onChange={(e) => setImage(e.target.value)}
      />

      <Button className="btn btn-add-friend">Add</Button>
    </form>
  );
}

function NoFriendSelected() {
  return (
    <div className="no-bill-container">
      <div className="receipt-container">
        <img src="/icons/receipt.svg" alt="" className="receipt-icon" />
      </div>
      <h3 className="no-bill-primary-text">No bill to split yet</h3>
      <p className="no-bill-secondary-text">
        Select a friend from the list to split a bill with them.
      </p>
    </div>
  );
}

function FormSplitBill({ selectedFriend, onSplitBill, inline = false }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const [whoIsPaying, setWhoIsPaying] = useState("user");
  const paidByFriend = bill ? Number(bill) - Number(paidByUser) : "";
  const value =
    whoIsPaying === "user" ? Number(paidByFriend) : -Number(paidByUser);
  const newBalance = selectedFriend.balance + value;

  let message, toneClass;

  if (newBalance > 0) {
    message = `After this, ${selectedFriend.name} will owe you €${newBalance}.`;
    toneClass = "summary-green";
  } else if (newBalance < 0) {
    message = `After this, you will owe ${selectedFriend.name} €${Math.abs(newBalance)}.`;
    toneClass = "summary-red";
  } else {
    message = `After this, you and ${selectedFriend.name} will be even.`;
    toneClass = "summary-even";
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || !paidByUser) return;
    if (Number(bill) <= 0 || Number(paidByUser) < 0) return;
    if (Number(paidByUser) > Number(bill)) return;

    onSplitBill(whoIsPaying === "user" ? paidByFriend : -Number(paidByUser));
  }
  return (
    <form
      className={`form-split-bill ${inline ? "form-split-bill--inline" : ""}`}
      onSubmit={handleSubmit}
    >
      <div className="selected-friend-info">
        <img
          src={selectedFriend.image}
          alt=""
          className="selected-friend-img"
        />
        <h2 className="selected-friend-name">
          Split a bill with {selectedFriend.name}
        </h2>
      </div>

      <div>
        <label htmlFor="bill" className="user-label ">
          Bill value
        </label>
        <div className="money-field">
          <span className="currency">€</span>
          <input
            type="number"
            min="0"
            value={bill}
            className="user-input user-input-active money-input"
            onChange={(e) => setBill(e.target.value)}
            id="bill"
          />
        </div>
      </div>

      <div className="user-container">
        <div>
          <label htmlFor="paid-user" className="user-label">
            Your expense
          </label>
          <div className="money-field">
            <span className="currency">€</span>
            <input
              type="number"
              min="0"
              id="paid-user"
              value={paidByUser}
              className="user-input user-input-active money-input"
              placeholder={bill ? "" : "Enter the bill first"}
              onChange={(e) =>
                setPaidByUser(
                  Number(e.target.value) > Number(bill)
                    ? paidByUser
                    : e.target.value,
                )
              }
            />
          </div>
        </div>
        <div>
          <label htmlFor="friend" className="user-label">
            {selectedFriend.name}'s expense
          </label>
          <div className="money-field">
            <span className="currency">€</span>
            <input
              type="text"
              readOnly
              value={paidByFriend}
              id="friend"
              className="user-input user-input-disabled money-input"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="paying" className="user-label">
          Who is paying the bill
        </label>
        <select
          value={whoIsPaying}
          onChange={(e) => setWhoIsPaying(e.target.value)}
          className="user-input user-input-active"
          id="paying"
        >
          <option value="user">You</option>
          <option value="friend">{selectedFriend.name}</option>
        </select>
      </div>

      {bill && paidByUser && (
        <div className={`summary ${toneClass}`}>
          <svg
            className="summary-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
          <p className="summary-text">{message}</p>
        </div>
      )}
      <Button className="btn btn-split-bill">Split bill</Button>
    </form>
  );
}
