import { useMemo, useState } from "react";
import { Box, Container, Tabs, Theme } from "@radix-ui/themes";
import { sampleBusinesses } from "./data/sampleBusinesses";
import { AppHeader } from "./layout/AppHeader";
import { Sidebar } from "./layout/Sidebar";
import { BusinessDrawer } from "./components/BusinessDrawer";
import { OutreachPage } from "./pages/OutreachPage";
import { SavedLeadsPage } from "./pages/SavedLeadsPage";
import { SearchPage } from "./pages/SearchPage";
import { SettingsPage } from "./pages/SettingsPage";
import { exportLeadsCsv, getVisibleResults } from "./utils/business";
import { searchGooglePlaces } from "./api/googlePlaces";

export function App() {
  const [activeTab, setActiveTab] = useState("search");
  const [location, setLocation] = useState("Brisbane");
  const [category, setCategory] = useState("All categories");
  const [dataSource, setDataSource] = useState("sample");
  const [filters, setFilters] = useState({
    missingWebsite: true,
    missingSocials: true,
    lowReviews: false,
  });
  const [selected, setSelected] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [businesses, setBusinesses] = useState(sampleBusinesses);
  const [queryRan, setQueryRan] = useState(false);
  const [searchStatus, setSearchStatus] = useState("idle");
  const [searchError, setSearchError] = useState("");

  const visibleResults = useMemo(
    () => getVisibleResults({ businesses, category, filters, queryRan }),
    [businesses, category, filters, queryRan],
  );

  const savedLeads = businesses.filter((business) => business.saved);

  function updateBusiness(id, updates) {
    setBusinesses((current) =>
      current.map((business) => (business.id === id ? { ...business, ...updates } : business)),
    );
    if (selected?.id === id) setSelected((current) => ({ ...current, ...updates }));
  }

  function toggleSaved(business) {
    updateBusiness(business.id, { saved: !business.saved });
  }

  function exportCsv(rows = savedLeads) {
    exportLeadsCsv(rows);
  }

  async function runSearch() {
    setQueryRan(true);
    setSelected(null);
    setDetailOpen(false);
    setSearchError("");

    if (dataSource === "sample") {
      setSearchStatus("idle");
      setBusinesses(sampleBusinesses);
      return;
    }

    setSearchStatus("loading");
    try {
      const googlePlaces = await searchGooglePlaces({ location, category });
      setBusinesses(googlePlaces);
      setSearchStatus("idle");
    } catch (error) {
      setBusinesses([]);
      setSearchStatus("error");
      setSearchError(error.message);
    }
  }

  return (
    <Theme appearance="dark" accentColor="gray" grayColor="slate" radius="small" scaling="100%">
      <Box className="app-shell">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="main">
          <Container size="4" px="5" py="5">
            <AppHeader canExport={visibleResults.length > 0} onExport={() => exportCsv(visibleResults)} />

            <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
              <Tabs.Content value="search">
                <SearchPage
                  location={location}
                  setLocation={setLocation}
                  category={category}
                  setCategory={setCategory}
                  dataSource={dataSource}
                  setDataSource={setDataSource}
                  filters={filters}
                  setFilters={setFilters}
                  onRun={runSearch}
                  queryRan={queryRan}
                  searchStatus={searchStatus}
                  searchError={searchError}
                  rows={visibleResults}
                  selected={selected}
                  setSelected={setSelected}
                  setDetailOpen={setDetailOpen}
                  toggleSaved={toggleSaved}
                />
              </Tabs.Content>

              <Tabs.Content value="saved">
                <SavedLeadsPage
                  rows={savedLeads}
                  setSelected={setSelected}
                  setDetailOpen={setDetailOpen}
                  exportCsv={exportCsv}
                />
              </Tabs.Content>

              <Tabs.Content value="outreach">
                <OutreachPage rows={savedLeads} updateBusiness={updateBusiness} exportCsv={exportCsv} />
              </Tabs.Content>

              <Tabs.Content value="settings">
                <SettingsPage />
              </Tabs.Content>
            </Tabs.Root>
          </Container>
        </main>

        {selected && (
          <BusinessDrawer
            business={businesses.find((business) => business.id === selected.id) || selected}
            open={detailOpen}
            setOpen={setDetailOpen}
            updateBusiness={updateBusiness}
            toggleSaved={toggleSaved}
          />
        )}
      </Box>
    </Theme>
  );
}
