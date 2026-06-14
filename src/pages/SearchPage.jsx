import {
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Flex,
  Grid,
  Heading,
  IconButton,
  Kbd,
  Select,
  Separator,
  Text,
  TextField,
} from "@radix-ui/themes";
import { CheckIcon, DrawingPinIcon, MagnifyingGlassIcon, StarIcon } from "@radix-ui/react-icons";
import { CircleHelp, Filter, Globe2, Inbox, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { categories } from "../data/sampleBusinesses";
import { Confidence } from "../components/Confidence";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { presenceLabel } from "../utils/business";

export function SearchPage({
  location,
  setLocation,
  category,
  setCategory,
  dataSource,
  setDataSource,
  filters,
  setFilters,
  onRun,
  queryRan,
  searchStatus,
  searchError,
  rows,
  selected,
  setSelected,
  setDetailOpen,
  toggleSaved,
}) {
  return (
    <Grid columns={{ initial: "1", lg: "340px 1fr" }} gap="4" mt="5">
      <SearchPanel
        location={location}
        setLocation={setLocation}
        category={category}
        setCategory={setCategory}
        dataSource={dataSource}
        setDataSource={setDataSource}
        filters={filters}
        setFilters={setFilters}
        onRun={onRun}
        searchStatus={searchStatus}
      />
      <ResultsPanel
        location={location}
        queryRan={queryRan}
        searchStatus={searchStatus}
        searchError={searchError}
        rows={rows}
        selected={selected}
        setSelected={setSelected}
        setDetailOpen={setDetailOpen}
        toggleSaved={toggleSaved}
      />
    </Grid>
  );
}

function SearchPanel({ location, setLocation, category, setCategory, dataSource, setDataSource, filters, setFilters, onRun, searchStatus }) {
  return (
    <Card className="panel sticky-panel">
      <Flex direction="column" gap="4">
        <Flex align="center" justify="between" className="query-heading">
          <Heading size="4">Query builder</Heading>
          <Badge color="gray" variant="surface" radius="small">
            <Filter size={13} /> filters
          </Badge>
        </Flex>
        <Box>
          <Text as="label" size="2" weight="medium" htmlFor="location">
            Location
          </Text>
          <TextField.Root id="location" mt="2" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City or suburb">
            <TextField.Slot>
              <DrawingPinIcon />
            </TextField.Slot>
          </TextField.Root>
        </Box>
        <Box>
          <Text as="label" size="2" weight="medium">
            Data source
          </Text>
          <Select.Root value={dataSource} onValueChange={setDataSource}>
            <Select.Trigger mt="2" />
            <Select.Content>
              <Select.Item value="sample">Sample data</Select.Item>
              <Select.Item value="google">Google Places</Select.Item>
            </Select.Content>
          </Select.Root>
        </Box>
        <Box>
          <Text as="label" size="2" weight="medium">
            Business category
          </Text>
          <Select.Root value={category} onValueChange={setCategory}>
            <Select.Trigger mt="2" />
            <Select.Content>
              {categories.map((item) => (
                <Select.Item key={item} value={item}>
                  {item}
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Root>
        </Box>
        <Separator size="4" />
        <Flex direction="column" gap="3">
          <CheckboxRow
            checked={filters.missingWebsite}
            onCheckedChange={(checked) => setFilters({ ...filters, missingWebsite: Boolean(checked) })}
            label="Missing or unknown website"
          />
          <CheckboxRow
            checked={filters.missingSocials}
            onCheckedChange={(checked) => setFilters({ ...filters, missingSocials: Boolean(checked) })}
            label="Missing or unknown socials"
          />
          <CheckboxRow
            checked={filters.lowReviews}
            onCheckedChange={(checked) => setFilters({ ...filters, lowReviews: Boolean(checked) })}
            label="Low review count"
          />
        </Flex>
        <Button size="3" className="primary-cta" onClick={onRun} disabled={searchStatus === "loading"}>
          <MagnifyingGlassIcon /> {searchStatus === "loading" ? "Searching..." : "Run search"}
        </Button>
        <Text size="1" color="gray">
          Google searches run through the local API proxy so your key stays off the client.
        </Text>
      </Flex>
    </Card>
  );
}

function CheckboxRow({ checked, onCheckedChange, label }) {
  return (
    <Text as="label" size="2" className="check-row">
      <Checkbox checked={checked} onCheckedChange={onCheckedChange} /> {label}
    </Text>
  );
}

function ResultsPanel({ location, queryRan, searchStatus, searchError, rows, selected, setSelected, setDetailOpen, toggleSaved }) {
  return (
    <Card className="panel results-panel">
      <Flex align="center" justify="between" gap="3" mb="4">
        <Box>
          <Heading size="4">Results</Heading>
          <Text size="2" color="gray">
            {searchStatus === "loading"
              ? "Searching Google Places"
              : queryRan
                ? `${rows.length} records for ${location || "selected location"}`
                : "Run a search to evaluate businesses"}
          </Text>
        </Box>
        <Badge color="gray" variant="surface" radius="small">
          <Kbd>Enter</Kbd> review
        </Badge>
      </Flex>

      {!queryRan && (
        <EmptyState icon={Inbox} title="No query run" body="Choose a location and category, then run a search to begin evaluation." />
      )}

      {queryRan && searchStatus === "loading" && (
        <EmptyState icon={Inbox} title="Searching" body="Checking the configured business data source now." />
      )}

      {queryRan && searchStatus === "error" && (
        <EmptyState icon={CircleHelp} title="Google Places needs setup" body={searchError || "The Google Places request could not be completed."} />
      )}

      {queryRan && searchStatus !== "loading" && searchStatus !== "error" && rows.length === 0 && (
        <EmptyState icon={CircleHelp} title="No sourced records" body="No records match the current filters. The app will not create placeholder businesses." />
      )}

      <Flex direction="column" gap="3">
        {rows.map((business) => (
          <div
            className={`result-row ${selected?.id === business.id ? "is-selected" : ""}`}
            key={business.id}
            role="button"
            tabIndex={0}
            onClick={() => {
              setSelected(business);
              setDetailOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setSelected(business);
                setDetailOpen(true);
              }
            }}
          >
            <Flex align="center" justify="between" gap="4">
              <Box className="result-main">
                <Flex align="center" gap="2" wrap="wrap">
                  <Heading size="3">{business.name}</Heading>
                  <StatusBadge status="sample">sample</StatusBadge>
                </Flex>
                <Text size="2" color="gray">
                  {business.area} · {business.category}
                </Text>
              </Box>
              <Flex align="center" gap="2" className="row-actions">
                <Confidence value={business.confidence} />
                <IconButton
                  variant={business.saved ? "solid" : "soft"}
                  color="gray"
                  aria-label={business.saved ? "Remove saved lead" : "Save lead"}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleSaved(business);
                  }}
                >
                  {business.saved ? <CheckIcon /> : <StarIcon />}
                </IconButton>
              </Flex>
            </Flex>
            <Grid columns={{ initial: "1", md: "repeat(4, 1fr)" }} gap="3" mt="3">
              <MiniField icon={Phone} label="Phone" value={business.phone.value} status={business.phone.status} />
              <MiniField icon={Globe2} label="Website" value={presenceLabel(business.website)} status={business.website.status} />
              <MiniField
                icon={Sparkles}
                label="Socials"
                value={`${presenceLabel(business.instagram)} / ${presenceLabel(business.facebook)}`}
                status={business.instagram.status === "present" && business.facebook.status === "present" ? "sample" : "missing"}
              />
              <MiniField icon={ShieldCheck} label="Google" value={presenceLabel(business.google)} status={business.google.status} />
            </Grid>
          </div>
        ))}
      </Flex>
    </Card>
  );
}

function MiniField({ icon: Icon, label, value, status }) {
  return (
    <Flex align="center" gap="2" className="mini-field">
      <Icon size={15} />
      <Box>
        <Text size="1" color="gray">
          {label}
        </Text>
        <Text as="div" size="2">
          {value} <StatusBadge status={status}>{status}</StatusBadge>
        </Text>
      </Box>
    </Flex>
  );
}
