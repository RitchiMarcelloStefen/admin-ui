import OverviewSVG from "../../icons/Overview.svg?react";
import TransactionSVG from "../../icons/Transaction.svg?react";
import BalanceSVG from "../../icons/wallet.svg?react";
import BillSVG from "../../icons/Bill.svg?react";
import ExpenseSVG from "../../icons/Expencces.svg?react";
import GoalSVG from "../../icons/Goal.svg?react";
import SettingSVG from "../../icons/Settings.svg?react";
import DetailSVG from "../../icons/Icon.svg?react";
import ChevronRightSVG from "../../icons/chevrons-right.svg?react";
import LogoutSVG from "../../icons/Icon2.svg?react";
import AdobeSVG from "../../icons/Adobe.svg?react";
import FigmaSVG from "../../icons/Figma.svg?react";
import FoodSVG from "../../icons/Food.svg?react";
import GamepadSVG from "../../icons/gamepad-2.svg?react";
import HouseSVG from "../../icons/Housing.svg?react";
import MovieSVG from "../../icons/Movie.svg?react";
import OtherSVG from "../../icons/Others.svg?react";
import ShoppingSVG from "../../icons/Shopping.svg?react";
import TransportSVG from "../../icons/Trasnport.svg?react";
import ArrowUpRightSVG from "../../icons/arrow-up-right.svg?react";
import EditSVG from "../../icons/edit.svg?react";
import MastercardSVG from "../../icons/Mastercard-Logo 1.svg?react";
import AwardSVG from "../../icons/Award.svg?react";

const createIcon =
  (SVG) =>
  ({ size = 24, color = "currentColor", ...props }) =>
    <SVG width={size} height={size} stroke={color} {...props} />;

const createArrowIcon = (direction) =>
  ({ size = 24, color = "currentColor", ...props }) => {
    const paths = {
      right: "M5 12h14m-7-7 7 7-7 7",
      down: "M12 5v14m-7-7 7 7 7-7",
      up: "M12 19V5m-7 7 7-7 7 7",
    };

    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d={paths[direction]} />
      </svg>
    );
  };

const Icon = {
  Overview: createIcon(OverviewSVG),
  Transaction: createIcon(TransactionSVG),
  Balance: createIcon(BalanceSVG),
  Bill: createIcon(BillSVG),
  Expense: createIcon(ExpenseSVG),
  Goal: createIcon(GoalSVG),
  Setting: createIcon(SettingSVG),
  Detail: createIcon(DetailSVG),
  ChevronRight: createIcon(ChevronRightSVG),
  Logout: createIcon(LogoutSVG),
  Adobe: createIcon(AdobeSVG),
  Figma: createIcon(FigmaSVG),
  Food: createIcon(FoodSVG),
  Gamepad: createIcon(GamepadSVG),
  House: createIcon(HouseSVG),
  Movie: createIcon(MovieSVG),
  Other: createIcon(OtherSVG),
  Shopping: createIcon(ShoppingSVG),
  Transport: createIcon(TransportSVG),
  ArrowRight: createArrowIcon("right"),
  ArrowDown: createArrowIcon("down"),
  ArrowUp: createArrowIcon("up"),
  Edit: createIcon(EditSVG),
  Mastercard: createIcon(MastercardSVG),
  Award: createIcon(AwardSVG),
  ArrowUpRight: createIcon(ArrowUpRightSVG),
};

export default Icon;
