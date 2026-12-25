"use client";

import {
  RowDataBoardRewardTotal202405,
  columnDefBoardRewardTotal202405,
} from "@/features/archives/board/table-column-defs/rewardTotal202405";
import {
  RowDataBoardRewardRound202405,
  columnDefBoardRewardRound202405,
} from "@/features/archives/board/table-column-defs/rewardRound202405";
import {
  RowDataBoardRewardCount202405,
  columnDefBoardRewardCount202405,
} from "@/features/archives/board/table-column-defs/rewardCount202405";
import {
  RowDataBoardRewardTotal202411,
  columnDefBoardRewardTotal202411,
} from "@/features/archives/board/table-column-defs/rewardTotal202411";
import {
  RowDataBoardRewardRound202411,
  columnDefBoardRewardRound202411,
} from "@/features/archives/board/table-column-defs/rewardRound202411";
import {
  RowDataBoardRewardCount202411,
  columnDefBoardRewardCount202411,
} from "@/features/archives/board/table-column-defs/rewardCount202411";
import {
  RowDataBoardRewardTotal202506,
  columnDefBoardRewardTotal202506,
} from "@/features/archives/board/table-column-defs/rewardTotal202506";
import {
  RowDataBoardRewardRound202506,
  columnDefBoardRewardRound202506,
} from "@/features/archives/board/table-column-defs/rewardRound202506";
import {
  RowDataBoardRewardTotal202511,
  columnDefBoardRewardTotal202511,
} from "@/features/archives/board/table-column-defs/rewardTotal202511";
import {
  RowDataBoardRewardRound202511,
  columnDefBoardRewardRound202511,
} from "@/features/archives/board/table-column-defs/rewardRound202511";
import {
  RowDataBoardRewardTotal202602,
  columnDefBoardRewardTotal202602,
} from "@/features/archives/board/table-column-defs/rewardTotal202602";
import {
  RowDataBoardRewardRound202602,
  columnDefBoardRewardRound202602,
} from "@/features/archives/board/table-column-defs/rewardRound202602";
import {
  RowDataBoardRewardTotal202606,
  columnDefBoardRewardTotal202606,
} from "@/features/archives/board/table-column-defs/rewardTotal202606";
import {
  RowDataBoardRewardRound202606,
  columnDefBoardRewardRound202606,
} from "@/features/archives/board/table-column-defs/rewardRound202606";
import {
  RowDataBoardRewardTotal202611,
  columnDefBoardRewardTotal202611,
} from "@/features/archives/board/table-column-defs/rewardTotal202611";
import {
  RowDataBoardRewardRound202611,
  columnDefBoardRewardRound202611,
} from "@/features/archives/board/table-column-defs/rewardRound202611";
import {
  RowDataBoardPoint,
  columnDefBoardPoint,
} from "@/features/archives/board/table-column-defs/point";
import {
  RowDataBoardStage,
  columnDefBoardStage,
} from "@/features/archives/board/table-column-defs/stage";
import {
  RowDataBoardEffect,
  columnDefBoardEffect,
} from "@/features/archives/board/table-column-defs/effect";
import {
  RowDataBoardCupid,
  columnDefBoardCupid,
} from "@/features/archives/board/table-column-defs/cupid";
import {
  RowDataBoardItem,
  columnDefBoardItem,
} from "@/features/archives/board/table-column-defs/item";

import GenericCollapseTable from "@/components/GenericCollapseTable";

interface Props {
  title: string;
  jsonFileName: string;
  tableType: string;
  tableSize?: "xs" | "sm" | "md" | "lg";
  enableNowrapHead?: boolean;
  enableNowrapBody?: boolean;
  pageSize?: number;
  pageSizeList?: number[];
  disablePagination?: boolean;
  disableSearchBox?: boolean;
  disableColumnFilter?: boolean;
  initialColumnVisibility?: { [K: string]: boolean };
  initialColumnPinning?: { [K: string]: string[] };
}

export default function BoardTable(props: Props) {
  switch (props.tableType) {
    case "boardRewardTotal202405":
      return (
        <GenericCollapseTable<RowDataBoardRewardTotal202405>
          {...props}
          columnDef={columnDefBoardRewardTotal202405}
        />
      );
    case "boardRewardRound202405":
      return (
        <GenericCollapseTable<RowDataBoardRewardRound202405>
          {...props}
          columnDef={columnDefBoardRewardRound202405}
        />
      );
    case "boardRewardCount202405":
      return (
        <GenericCollapseTable<RowDataBoardRewardCount202405>
          {...props}
          columnDef={columnDefBoardRewardCount202405}
        />
      );
    case "boardRewardTotal202411":
      return (
        <GenericCollapseTable<RowDataBoardRewardTotal202411>
          {...props}
          columnDef={columnDefBoardRewardTotal202411}
        />
      );
    case "boardRewardRound202411":
      return (
        <GenericCollapseTable<RowDataBoardRewardRound202411>
          {...props}
          columnDef={columnDefBoardRewardRound202411}
        />
      );
    case "boardRewardCount202411":
      return (
        <GenericCollapseTable<RowDataBoardRewardCount202411>
          {...props}
          columnDef={columnDefBoardRewardCount202411}
        />
      );
    case "boardRewardTotal202506":
      return (
        <GenericCollapseTable<RowDataBoardRewardTotal202506>
          {...props}
          columnDef={columnDefBoardRewardTotal202506}
        />
      );
    case "boardRewardRound202506":
      return (
        <GenericCollapseTable<RowDataBoardRewardRound202506>
          {...props}
          columnDef={columnDefBoardRewardRound202506}
        />
      );
    case "boardRewardTotal202511":
      return (
        <GenericCollapseTable<RowDataBoardRewardTotal202511>
          {...props}
          columnDef={columnDefBoardRewardTotal202511}
        />
      );
    case "boardRewardRound202511":
      return (
        <GenericCollapseTable<RowDataBoardRewardRound202511>
          {...props}
          columnDef={columnDefBoardRewardRound202511}
        />
      );
    case "boardRewardTotal202602":
      return (
        <GenericCollapseTable<RowDataBoardRewardTotal202602>
          {...props}
          columnDef={columnDefBoardRewardTotal202602}
        />
      );
    case "boardRewardRound202602":
      return (
        <GenericCollapseTable<RowDataBoardRewardRound202602>
          {...props}
          columnDef={columnDefBoardRewardRound202602}
        />
      );
    case "boardRewardTotal202606":
      return (
        <GenericCollapseTable<RowDataBoardRewardTotal202606>
          {...props}
          columnDef={columnDefBoardRewardTotal202606}
        />
      );
    case "boardRewardRound202606":
      return (
        <GenericCollapseTable<RowDataBoardRewardRound202606>
          {...props}
          columnDef={columnDefBoardRewardRound202606}
        />
      );
    case "boardRewardTotal202611":
      return (
        <GenericCollapseTable<RowDataBoardRewardTotal202611>
          {...props}
          columnDef={columnDefBoardRewardTotal202611}
        />
      );
    case "boardRewardRound202611":
      return (
        <GenericCollapseTable<RowDataBoardRewardRound202611>
          {...props}
          columnDef={columnDefBoardRewardRound202611}
        />
      );
    case "boardPoint":
      return (
        <GenericCollapseTable<RowDataBoardPoint>
          {...props}
          columnDef={columnDefBoardPoint}
        />
      );
    case "boardStage":
      return (
        <GenericCollapseTable<RowDataBoardStage>
          {...props}
          columnDef={columnDefBoardStage}
        />
      );
    case "boardEffect":
      return (
        <GenericCollapseTable<RowDataBoardEffect>
          {...props}
          columnDef={columnDefBoardEffect}
        />
      );
    case "boardCupid":
      return (
        <GenericCollapseTable<RowDataBoardCupid>
          {...props}
          columnDef={columnDefBoardCupid}
        />
      );
    case "boardItem":
      return (
        <GenericCollapseTable<RowDataBoardItem>
          {...props}
          columnDef={columnDefBoardItem}
        />
      );
  }
}
