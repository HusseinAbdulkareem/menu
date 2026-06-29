"use client";

import { Skeleton } from "antd";

export default function RestaurantMenuLoading() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="h-44 animate-pulse bg-gradient-to-br from-slate-200 to-slate-300" />

      <div className="border-b border-slate-950/5 bg-white">
        <div className="mx-auto max-w-3xl px-4 pt-3 pb-1">
          <Skeleton.Input active block style={{ height: 44, borderRadius: 999 }} />
          <div className="mt-2 flex gap-2 overflow-hidden py-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton.Button key={i} active shape="round" className="shrink-0" />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-6">
        <div className="mb-8 rounded-3xl bg-white p-6 shadow-sm">
          <Skeleton active paragraph={{ rows: 3 }} />
        </div>

        <Skeleton.Input active style={{ width: 160, borderRadius: 8, marginBottom: 20 }} />

        <div className="grid gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-[26px] bg-white p-4 shadow-sm">
              <div className="flex gap-4">
                <Skeleton.Avatar active size={80} shape="square" style={{ borderRadius: 20 }} />
                <div className="flex-1">
                  <Skeleton active paragraph={{ rows: 2 }} title={{ width: "60%" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
