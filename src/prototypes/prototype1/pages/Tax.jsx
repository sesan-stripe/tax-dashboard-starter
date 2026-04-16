import { useState } from 'react';
import { Button, Badge } from '../../../sail';
import Tabs from '../../../sail/Tabs';
import { Icon } from '../../../icons/SailIcons';
import { FlagIcon } from '../../../icons/SailFlagIcons';

const Placeholder = ({ className = '' }) => (
  <div className={`bg-offset rounded-xl ${className}`} />
);


function NeedsAttention() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-heading-small text-default">Needs attention</h2>
      <div className="border border-border rounded-lg overflow-hidden bg-surface">
        <div className="flex gap-3 items-center p-3">
          <div className="size-8 rounded bg-[#d1fab3] flex items-center justify-center shrink-0">
            <Icon name="check" size="small" className="text-[#2b8700]" />
          </div>
          <span className="text-label-medium-emphasized text-default">You're all set</span>
        </div>
        <div className="px-3 pb-3">
          <p className="text-body-small text-default">
            None of your locations need attention right now. We'll let you know when something changes.
          </p>
        </div>
      </div>
    </div>
  );
}

// Chart data for Key Metrics stacked bar chart
const CHART_DATA = [
  { label: 'Jan 1–7', blue: 21, purple: 14 },
  { label: 'Jan 8–14', blue: 23, purple: 32 },
  { label: 'Jan 15–21', blue: 30, purple: 39 },
  { label: 'Jan 22–28', blue: 22, purple: 16 },
];
const CHART_MAX = 70;
const Y_LABELS = ['$12K', '$9K', '$6K', '$3K', '0'];

function KeyMetrics() {
  return (
    <div className="flex flex-col gap-4">
      {/* Section header */}
      <div className="flex flex-col gap-3">
        <h2 className="text-heading-small text-default">Key metrics</h2>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 h-6 px-2 text-label-small-emphasized border border-border rounded-full hover:bg-offset transition-colors">
            <span className="text-subdued">Date range</span>
            <span className="w-px h-3 bg-[#b6c0cd]" />
            <span className="text-brand">Last 3 months</span>
            <Icon name="chevronDown" size="xxsmall" className="text-brand" />
          </button>
          <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
            <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
            Location
          </button>
        </div>
      </div>

      {/* Chart card */}
      <div className="border border-border rounded-lg p-4 bg-surface">
        {/* Metric header */}
        <div className="flex flex-col gap-1 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-label-medium-emphasized text-default">Tax collected</span>
              <Icon name="info" size="small" className="text-icon-subdued opacity-50" />
            </div>
            <div className="flex items-center gap-1 text-label-small text-subdued opacity-60">
              <span>Explore</span>
              <Icon name="externalLink" size="xxsmall" />
            </div>
          </div>
          <p className="text-heading-medium text-default">$123,456.78</p>
        </div>

        {/* Chart */}
        <div>
          {/* Grid + bars area */}
          <div className="relative" style={{ height: 240 }}>
            {/* Horizontal grid lines + Y labels */}
            {Y_LABELS.map((label, i) => {
              const top = (i / (Y_LABELS.length - 1)) * 100;
              return (
                <div key={label} className="absolute left-0 right-0 flex items-center" style={{ top: `${top}%` }}>
                  <div className="flex-1 border-t border-border" />
                  <span className="text-label-small text-[#99a5b8] w-12 text-right pl-2 -translate-y-px">{label}</span>
                </div>
              );
            })}
            {/* Bars — anchored to bottom (0 line) */}
            <div className="absolute inset-0 right-14 flex items-end">
              {CHART_DATA.map((d) => {
                const blueH = (d.blue / CHART_MAX) * 100;
                const purpleH = (d.purple / CHART_MAX) * 100;
                return (
                  <div key={d.label} className="flex-1 flex justify-center">
                    <div className="w-10 flex flex-col gap-0.5">
                      <div className="bg-[#0055bc] rounded-sm" style={{ height: `${blueH * 2.4}px` }} />
                      <div className="bg-[#96f] rounded-sm" style={{ height: `${purpleH * 2.4}px` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* X-axis labels */}
          <div className="flex mr-14 mt-4">
            {CHART_DATA.map((d) => (
              <span key={d.label} className="flex-1 text-center text-label-small text-subdued">{d.label}</span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end mt-3">
          <div className="flex items-center gap-1 text-label-small text-[#818da0]">
            <Icon name="arrowsLoop" size="xxsmall" className="text-[#818da0]" />
            <span>4 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const imgShopify = "https://www.figma.com/api/mcp/asset/fc12d421-b280-41bc-90d1-a428bf33b454";
const imgImport = "https://www.figma.com/api/mcp/asset/2a0f779f-f96f-487e-b5f8-181b0dbd07b5";

function SecondaryColumn() {
  const [cardIndex, setCardIndex] = useState(0);

  return (
    <div className="flex flex-col gap-8">
      {/* Subscriptions card */}
      <div>
        <div className="border border-border rounded-lg p-4 bg-surface flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <div>
              <span className="text-label-medium-emphasized text-default">Where you're using tax:</span>
              <div className="flex items-center justify-between">
                <p className="text-heading-small text-default">Subscriptions</p>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-label-small rounded bg-badge-success-surface text-badge-success-text">
                  Tax enabled
                  <Icon name="check" size="xxsmall" />
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-body-small text-default">
                123 subscriptions aren't automatically calculating or collecting tax
              </p>
              {/* Rollup bar */}
              <div className="flex gap-px rounded overflow-hidden">
                <div className="bg-[#96f] h-4 flex-[13]" />
                <div className="bg-[#c5c7ce] h-4 flex-[1]" />
              </div>
              {/* Legend rows */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-3 bg-[#96f]" />
                    <span className="text-body-small text-default">With tax turned on</span>
                  </div>
                  <span className="text-label-medium-emphasized text-default">12,975</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-3 bg-[#c5c7ce]" />
                    <span className="text-body-small text-default">With tax turned off</span>
                  </div>
                  <span className="text-label-medium-emphasized text-default">123</span>
                </div>
              </div>
              <span className="text-label-small text-subdued">Updated October 1, 2024</span>
            </div>
          </div>
          <button className="text-label-medium-emphasized text-brand flex items-center gap-1 hover:underline">
            Review subscriptions
            <Icon name="chevronRight" size="xxsmall" />
          </button>
        </div>
        {/* Card pagination */}
        <div className="flex items-center justify-between px-1 py-2">
          <span className="text-label-small text-subdued">1 / 4</span>
          <div className="flex items-center gap-4">
            <button className="text-icon-subdued hover:text-default transition-colors">
              <Icon name="arrowLeft" size="small" />
            </button>
            <button className="text-icon-default hover:text-default transition-colors">
              <Icon name="arrowRight" size="small" />
            </button>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="text-heading-small text-default pb-2">Resources</h3>
        <div className="border-t border-border">
          {['How Tax works', 'Learn about filing and remittance', 'Learn about Stripe Tax pricing', 'Send feedback'].map((item, i, arr) => (
            <button key={item} className={`flex items-center justify-between w-full py-2 text-left hover:bg-offset/50 transition-colors ${i < arr.length - 1 ? 'border-b border-border' : ''}`}>
              <span className="text-label-medium-emphasized text-default">{item}</span>
              <Icon name="chevronRight" size="xxsmall" className="text-icon-subdued" />
            </button>
          ))}
        </div>
      </div>

      {/* Import transactions */}
      <div>
        <div className="pb-2">
          <h3 className="text-heading-small text-default">Import transactions</h3>
          <p className="text-body-small text-subdued">Calculate and report tax on transactions made off of Stripe.</p>
        </div>
        <div>
          <button className="flex items-center gap-4 w-full py-2 border-b border-border hover:bg-offset/50 transition-colors text-left">
            <div className="border border-[#ebeef1] rounded px-2.5 py-2 bg-surface">
              <img src={imgShopify} alt="Shopify" className="size-5" />
            </div>
            <span className="flex-1 text-label-medium-emphasized text-default">Shopify</span>
            <Icon name="chevronRight" size="xxsmall" className="text-icon-subdued" />
          </button>
          <button className="flex items-center gap-4 w-full py-2 border-b border-border hover:bg-offset/50 transition-colors text-left">
            <div className="bg-offset rounded p-3">
              <img src={imgImport} alt="Import" className="size-4" />
            </div>
            <span className="flex-1 text-label-medium-emphasized text-default">Manual data imports</span>
            <Icon name="chevronRight" size="xxsmall" className="text-icon-subdued" />
          </button>
        </div>
      </div>
    </div>
  );
}

const LOCATIONS = [
  { name: 'Texas', flag: 'US', status: 'collecting', filing: 'Automatic filing', registrations: 1, filingFrequency: 'Monthly' },
  { name: 'New Jersey', flag: 'US', status: 'collecting', filing: 'Under review', registrations: 1, filingFrequency: null },
  { name: 'Missouri', flag: 'US', status: 'collecting', filing: 'Needs attention', registrations: 1, filingFrequency: null },
  { name: 'Maine', flag: 'US', status: 'collecting', filing: 'Cancelled', registrations: 1, filingFrequency: null },
  { name: 'New York', flag: 'US', status: 'collecting', filing: 'Incomplete setup', registrations: 1, filingFrequency: null },
  { name: 'Ohio', flag: 'US', status: 'collecting', filing: null, registrations: 1, filingFrequency: null },
  { name: 'Michigan', flag: 'US', status: 'collecting', filing: null, registrations: 1, filingFrequency: null },
  { name: 'Missouri', flag: 'US', status: 'needs_attention', issueType: 'Filing setup issue', grossVolume: null, thresholdLimit: null, sales: null },
  { name: 'Maine', flag: 'US', status: 'needs_attention', issueType: 'Registration application issue', grossVolume: '78%', thresholdLimit: '$250,000 USD', sales: 'US$280,000 USD' },
  { name: 'Illinois', flag: 'US', status: 'needs_attention', issueType: 'Threshold exceeded', grossVolume: '92%', thresholdLimit: '$250,000 USD', sales: 'US$280,000 USD' },
  { name: 'Germany', flag: 'DE', status: 'needs_attention', issueType: 'Threshold exceeded', grossVolume: '85%', thresholdLimit: '$250,000 USD', sales: 'US$280,000 USD' },
  { name: 'Indonesia', flag: 'ID', status: 'not_collecting', regEndDate: '26 Sept 2025', thresholdLimit: 'IDR 50,000,000', sales: 'IDR 55,590,420' },
  { name: 'Ethiopia', flag: 'ET', status: 'not_collecting', regEndDate: '18 Mar 2026', thresholdLimit: 'ETB 2,000,000', sales: 'ETB 19,931' },
  { name: 'Germany', flag: 'DE', status: 'not_collecting', regEndDate: null, thresholdLimit: null, sales: null },
];

const SUMMARY_CARDS = [
  { label: 'All locations', filter: null },
  { label: 'Needs attention', filter: 'needs_attention' },
  { label: 'Collecting and filing', filter: 'collecting' },
  { label: 'Not collecting', filter: 'not_collecting' },
];

const FILING_BADGE = {
  'Automatic filing': 'success',
  'Under review': 'info',
  'Needs attention': 'warning',
  'Cancelled': 'danger',
  'Incomplete setup': 'default',
};

const STATUS_BADGE = {
  collecting: { label: 'Collecting tax', variant: 'success' },
  needs_attention: { label: 'Needs attention', variant: 'warning' },
  not_collecting: { label: 'Not collecting tax', variant: 'default' },
};

function LocationsTab() {
  const [activeCard, setActiveCard] = useState(0);

  const activeFilter = SUMMARY_CARDS[activeCard].filter;
  const filteredLocations = activeFilter
    ? LOCATIONS.filter((loc) => loc.status === activeFilter)
    : LOCATIONS;

  const counts = SUMMARY_CARDS.map((card) =>
    card.filter ? LOCATIONS.filter((loc) => loc.status === card.filter).length : LOCATIONS.length
  );

  return (
    <div>
      {/* Summary cards */}
      <div className="flex gap-3 mb-4">
        {SUMMARY_CARDS.map((card, i) => (
          <button
            key={card.label}
            onClick={() => setActiveCard(i)}
            className={`flex-1 text-left px-3 py-2 rounded-lg cursor-pointer transition-colors border ${
              activeCard === i ? 'border-transparent ring-2 ring-brand bg-surface' : 'border-border bg-surface hover:bg-offset'
            }`}
          >
            <span className={`text-body-small ${activeCard === i ? 'text-brand' : 'text-subdued'}`}>
              {card.label}
            </span>
            <p className={`text-body-large-emphasized ${activeCard === i ? 'text-brand' : 'text-default'}`}>
              {counts[i]}
            </p>
          </button>
        ))}
      </div>

      {/* Section header for needs attention */}
      {activeFilter === 'needs_attention' && (
        <div className="mb-4">
          <h2 className="text-heading-small text-default">Locations where you need to take action</h2>
          <p className="text-body-small text-subdued">In some locations we think you need to collect tax, fix your filing setup or there are issues with your tax registration.</p>
        </div>
      )}

      {/* Filters row */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
            <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
            Region
          </button>
          {activeFilter === 'needs_attention' ? (
            <>
              <button className="flex items-center gap-1.5 h-6 px-2 text-label-small-emphasized border border-border rounded-full hover:bg-offset transition-colors">
                <span className="text-subdued">Status</span>
                <span className="w-px h-3 bg-[#b6c0cd]" />
                <span className="text-brand">Needs attention</span>
                <Icon name="chevronDown" size="xxsmall" className="text-brand" />
              </button>
              <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
                <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
                Issue type
              </button>
              <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
                <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
                Threshold limit
              </button>
              <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
                <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
                Sales / Transactions
              </button>
              <button className="text-label-small-emphasized text-brand hover:underline ml-1">Clear filters</button>
            </>
          ) : activeFilter === 'collecting' ? (
            <>
              <button className="flex items-center gap-1.5 h-6 px-2 text-label-small-emphasized border border-border rounded-full hover:bg-offset transition-colors">
                <span className="text-subdued">Status</span>
                <span className="w-px h-3 bg-[#b6c0cd]" />
                <span className="text-brand">Collecting tax</span>
                <Icon name="chevronDown" size="xxsmall" className="text-brand" />
              </button>
              <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
                <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
                Filing setup
              </button>
              <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
                <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
                Filing frequency
              </button>
              <button className="text-label-small-emphasized text-brand hover:underline ml-1">Clear filters</button>
            </>
          ) : activeFilter === 'not_collecting' ? (
            <>
              <button className="flex items-center gap-1.5 h-6 px-2 text-label-small-emphasized border border-border rounded-full hover:bg-offset transition-colors">
                <span className="text-subdued">Status</span>
                <span className="w-px h-3 bg-[#b6c0cd]" />
                <span className="text-brand">Not collecting tax</span>
                <Icon name="chevronDown" size="xxsmall" className="text-brand" />
              </button>
              <button className="text-label-small-emphasized text-brand hover:underline ml-1">Clear filters</button>
            </>
          ) : (
            <>
              <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
                <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
                Status
              </button>
              <button className="flex items-center gap-1 h-6 pl-1.5 pr-2 text-label-small-emphasized text-subdued border border-dashed border-[#b6c0cd] rounded-full hover:bg-offset transition-colors">
                <Icon name="addCircle" size="xsmall" className="text-icon-subdued" />
                Filing setup
              </button>
            </>
          )}
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-label-small-emphasized text-default border border-border rounded-lg hover:bg-offset transition-colors">
          <Icon name="settings" size="small" className="text-icon-subdued" />
          Edit columns
        </button>
      </div>

      {/* Table */}
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left text-label-small-emphasized text-default py-2 w-[200px]">Location</th>
            {activeFilter === 'needs_attention' ? (
              <>
                <th className="text-left text-label-small-emphasized text-default py-2 w-[140px]">Status</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Issue type</th>
                <th className="text-left text-label-small-emphasized text-default py-2">% of gross volume</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Threshold limit</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Sales / Transactions</th>
              </>
            ) : activeFilter === 'collecting' ? (
              <>
                <th className="text-left text-label-small-emphasized text-default py-2">Registrations</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Filing setup</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Filing frequency</th>
              </>
            ) : activeFilter === 'not_collecting' ? (
              <>
                <th className="text-left text-label-small-emphasized text-default py-2">Status</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Registration end date</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Threshold limit</th>
                <th className="text-left text-label-small-emphasized text-default py-2">Sales / Transactions</th>
              </>
            ) : (
              <>
                <th className="text-left text-label-small-emphasized text-default py-2 w-[180px]">Status</th>
                <th className="text-left text-label-small-emphasized text-default py-2 w-[180px]">Filing setup</th>
              </>
            )}
            <th className="w-[40px]"></th>
          </tr>
        </thead>
        <tbody>
          {filteredLocations.map((loc, i) => {
            const badge = STATUS_BADGE[loc.status];
            return (
              <tr key={`${loc.name}-${i}`} className="border-b border-border hover:bg-offset/50 transition-colors">
                <td className="py-1.5 pr-4 align-middle">
                  <div className="flex items-center gap-2.5">
                    <FlagIcon name={loc.flag} className="size-[18px] shrink-0 rounded-sm" />
                    <span className="text-label-medium-emphasized text-default leading-none">{loc.name}</span>
                  </div>
                </td>
                {activeFilter === 'needs_attention' ? (
                  <>
                    <td className="py-1.5 pr-4 align-middle">
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </td>
                    <td className="py-1.5 pr-4 text-body-small text-default align-middle">{loc.issueType || '—'}</td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.grossVolume || '—'}</td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.thresholdLimit || '—'}</td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.sales || '—'}</td>
                  </>
                ) : activeFilter === 'collecting' ? (
                  <>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.registrations || '—'}</td>
                    <td className="py-1.5 pr-4 align-middle">
                      {loc.filing ? <Badge variant={FILING_BADGE[loc.filing] || 'default'}>{loc.filing}</Badge> : '—'}
                    </td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.filingFrequency || '—'}</td>
                  </>
                ) : activeFilter === 'not_collecting' ? (
                  <>
                    <td className="py-1.5 pr-4 align-middle">
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.regEndDate || '—'}</td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.thresholdLimit || '—'}</td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">{loc.sales || '—'}</td>
                  </>
                ) : (
                  <>
                    <td className="py-1.5 pr-4 align-middle">
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </td>
                    <td className="py-1.5 pr-4 text-body-small text-subdued align-middle">
                      {loc.filing || '—'}
                    </td>
                  </>
                )}
                <td className="py-1.5 text-right align-middle">
                  <button className="p-1 rounded hover:bg-offset transition-colors text-icon-subdued">
                    <Icon name="more" size="small" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-3">
        <span className="text-body-small text-subdued">{filteredLocations.length} of {LOCATIONS.length} results</span>
        <div className="flex items-center gap-0.5">
          <button
            disabled
            className="px-3 py-1.5 text-label-small text-subdued border border-border rounded-lg opacity-50 cursor-not-allowed"
          >
            Previous
          </button>
          <button className="px-3 py-1.5 text-label-small-emphasized text-default border border-border rounded-lg hover:bg-offset transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

const tabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'locations', label: 'Locations' },
  { key: 'transactions', label: 'Transactions' },
  { key: 'customisations', label: 'Customisations' },
];

export default function Tax() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div>
      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-heading-xlarge text-default">Tax</h1>
        <div className="flex items-center gap-2">
          <Button variant="primary" size="md">Collect and file tax</Button>
          <Button variant="secondary" size="md" icon={<Icon name="add" size="small" />}>Quick actions</Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-4">
            <div className="flex gap-10">
              <div className="flex flex-col gap-4 flex-[2]">
                <KeyMetrics />
                <NeedsAttention />
              </div>
              <div className="flex-[0.75] min-w-[280px]">
                <SecondaryColumn />
              </div>
            </div>
          </div>
        )}
        {activeTab === 'locations' && <LocationsTab />}
        {activeTab === 'transactions' && (
          <div className="flex flex-col gap-4">
            <Placeholder className="h-[200px]" />
            <Placeholder className="h-[300px]" />
            <Placeholder className="h-[200px]" />
          </div>
        )}
        {activeTab === 'customisations' && (
          <div className="flex flex-col gap-4">
            <Placeholder className="h-[160px]" />
            <Placeholder className="h-[240px]" />
            <Placeholder className="h-[160px]" />
          </div>
        )}
      </Tabs>
    </div>
  );
}
