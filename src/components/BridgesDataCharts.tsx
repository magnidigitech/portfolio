"use client";

import { useState } from "react";
import { bridgesCaseStudyData } from "@/data/bridges";

type ChartView = "square" | "wix";

const currencyFmt = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const exactCurrencyFmt = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function BridgesDataCharts() {
  const [view, setView] = useState<ChartView>("square");
  const [selectedYear, setSelectedYear] = useState<string>("2024");

  const ledger = bridgesCaseStudyData.annualLedger;
  const wixYears = ledger.filter((r) => typeof r.wixOnlineSales === "number");
  const activeDataset = view === "square" ? ledger : wixYears;

  const maxValue =
    view === "square"
      ? Math.max(...ledger.map((r) => r.squareGrossSales))
      : Math.max(...wixYears.map((r) => r.wixOnlineSales ?? 0));

  const selectedRecord =
    activeDataset.find((r) => r.year === selectedYear) ??
    activeDataset[activeDataset.length - 1];

  return (
    <div className="space-y-8">
      {/* Interactive Bar Chart */}
      <div className="editorial-card p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-[#e8e7e3] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1e3a5f]">
              Supporting Evidence · Interactive Breakdown
            </p>
            <h3 className="font-display mt-1 text-xl font-bold text-[#202020]">
              {view === "square"
                ? "Square POS — Annual Gross Sales (2018–2024)"
                : "Wix Restaurant Orders — Online Ordering Revenue (2021–2024)"}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Select supporting dataset"
            className="inline-flex rounded-full border border-[#e8e7e3] bg-[#f6f5f1] p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={view === "square"}
              onClick={() => setView("square")}
              className={`min-h-9 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                view === "square"
                  ? "bg-[#202020] text-[#f6f5f1]"
                  : "text-[#404040] hover:text-[#202020]"
              }`}
            >
              Square Gross Sales
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={view === "wix"}
              onClick={() => setView("wix")}
              className={`min-h-9 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                view === "wix"
                  ? "bg-[#202020] text-[#f6f5f1]"
                  : "text-[#404040] hover:text-[#202020]"
              }`}
            >
              Wix Online Orders
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex h-64 items-end gap-3 sm:gap-5 border-b border-[#e8e7e3] pb-3">
              {activeDataset.map((record) => {
                const value =
                  view === "square"
                    ? record.squareGrossSales
                    : record.wixOnlineSales ?? 0;
                const heightPct = Math.max(8, Math.round((value / maxValue) * 100));
                const isSelected = record.year === selectedRecord.year;
                const isPostLaunch = Number(record.year) >= 2022;

                return (
                  <button
                    key={record.year}
                    type="button"
                    onClick={() => setSelectedYear(record.year)}
                    aria-label={`${record.year}: ${currencyFmt.format(value)}`}
                    className="group flex flex-1 flex-col items-center justify-end gap-2 h-full cursor-pointer"
                  >
                    <span className="font-mono text-[10px] font-semibold text-[#616161] group-hover:text-[#202020] sm:text-xs">
                      {value >= 100000
                        ? `$${(value / 1000).toFixed(0)}K`
                        : `$${(value / 1000).toFixed(1)}K`}
                    </span>
                    <div className="relative flex w-full flex-1 items-end">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          isSelected
                            ? "bg-[#1e3a5f]"
                            : isPostLaunch
                              ? "bg-[#202020] group-hover:bg-[#1e3a5f]/80"
                              : "bg-[#d0cec7] group-hover:bg-[#616161]"
                        }`}
                      />
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? "text-[#1e3a5f]" : "text-[#404040]"
                      }`}
                    >
                      {record.year}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-[#616161]">
              Click any year bar to inspect the verified Square &amp; Wix
              figures. Pre-2022 baseline shown in muted stone; 2022–2024
              post-intervention growth shown in charcoal/blue.
            </p>
          </div>

          <div className="rounded-xl border border-[#e8e7e3] bg-[#f6f5f1] p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#e8e7e3] pb-3">
              <span className="font-mono text-sm font-bold text-[#202020]">
                {selectedRecord.year} Snapshot
              </span>
              {(view === "square"
                ? selectedRecord.yoyGrowth
                : selectedRecord.wixYoY) && (
                <span className="rounded-full bg-[#edf2f7] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#1e3a5f]">
                  {view === "square"
                    ? selectedRecord.yoyGrowth
                    : selectedRecord.wixYoY}{" "}
                  YoY
                </span>
              )}
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-[#616161]">Square Gross Sales</dt>
                <dd className="font-mono font-semibold text-[#202020]">
                  {exactCurrencyFmt.format(selectedRecord.squareGrossSales)}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#616161]">Customer Tips</dt>
                <dd className="font-mono font-semibold text-[#202020]">
                  {exactCurrencyFmt.format(selectedRecord.squareTips)}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#616161]">Gift Card Sales</dt>
                <dd className="font-mono font-semibold text-[#202020]">
                  {exactCurrencyFmt.format(selectedRecord.squareGiftCardSales)}
                </dd>
              </div>
              {typeof selectedRecord.wixOnlineSales === "number" && (
                <>
                  <div className="flex justify-between gap-2 border-t border-[#e8e7e3] pt-2.5">
                    <dt className="text-[#616161]">Wix Online Sales</dt>
                    <dd className="font-mono font-semibold text-[#1e3a5f]">
                      {currencyFmt.format(selectedRecord.wixOnlineSales)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#616161]">Wix Online Orders</dt>
                    <dd className="font-mono font-semibold text-[#202020]">
                      {selectedRecord.wixOrders?.toLocaleString("en-US")}
                    </dd>
                  </div>
                </>
              )}
            </dl>
          </div>
        </div>
      </div>

      {/* Complete Verified Ledger Table */}
      <div className="editorial-card overflow-hidden p-6 sm:p-8">
        <div className="mb-5">
          <h3 className="font-display text-lg font-bold text-[#202020]">
            Verified Annual Financial Ledger (Square &amp; Wix Reports)
          </h3>
          <p className="mt-1 text-xs text-[#616161]">
            Exact figures extracted from Square Dashboard Sales Summary
            (2018–2024) and Wix Restaurant Orders Sales Overview (2021–2025 YTD).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#e8e7e3] font-mono text-[11px] uppercase tracking-wider text-[#616161]">
                <th scope="col" className="py-3 pr-4">
                  Year
                </th>
                <th scope="col" className="py-3 pr-4">
                  Gross Sales (Square)
                </th>
                <th scope="col" className="py-3 pr-4">
                  YoY
                </th>
                <th scope="col" className="py-3 pr-4">
                  Customer Tips
                </th>
                <th scope="col" className="py-3 pr-4">
                  Gift Cards
                </th>
                <th scope="col" className="py-3 pr-4">
                  Wix Online Sales
                </th>
                <th scope="col" className="py-3">
                  Wix Orders
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8e7e3]">
              {ledger.map((row) => (
                <tr key={row.year} className="hover:bg-[#f6f5f1]/60">
                  <th
                    scope="row"
                    className="py-3.5 pr-4 font-mono font-semibold text-[#202020]"
                  >
                    {row.year}
                  </th>
                  <td className="py-3.5 pr-4 font-mono font-semibold text-[#202020]">
                    {exactCurrencyFmt.format(row.squareGrossSales)}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs">
                    {row.yoyGrowth ? (
                      <span className="rounded-full bg-[#edf2f7] px-2 py-0.5 font-semibold text-[#1e3a5f]">
                        {row.yoyGrowth}
                      </span>
                    ) : (
                      <span className="text-[#616161]">—</span>
                    )}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-[#404040]">
                    {exactCurrencyFmt.format(row.squareTips)}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-[#404040]">
                    {exactCurrencyFmt.format(row.squareGiftCardSales)}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-[#404040]">
                    {typeof row.wixOnlineSales === "number"
                      ? `${currencyFmt.format(row.wixOnlineSales)}${
                          row.wixYoY && row.wixYoY !== "Baseline"
                            ? ` (${row.wixYoY})`
                            : ""
                        }`
                      : "—"}
                  </td>
                  <td className="py-3.5 font-mono text-[#404040]">
                    {typeof row.wixOrders === "number"
                      ? row.wixOrders.toLocaleString("en-US")
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-[#616161]">
          Additional 2025 Wix YTD snapshot (Jan 1 – Mar 13, 2025):{" "}
          <strong className="font-semibold text-[#202020]">
            {bridgesCaseStudyData.wix2025Ytd.sales}
          </strong>{" "}
          across{" "}
          <strong className="font-semibold text-[#202020]">
            {bridgesCaseStudyData.wix2025Ytd.orders}
          </strong>{" "}
          online orders.
        </p>
      </div>
    </div>
  );
}
