<script lang="ts">
  import { resolve } from "$app/paths";
  import { toast } from "svelte-sonner";
  import { toastErrorMessage } from "#lib/utils/error.ts";
  import SettingsIcon from "~icons/solar/settings-bold";
  import DeleteIcon from "~icons/solar/trash-bin-2-bold";
  import Button from "#lib/components/input/Button.svelte";
  import SolarMenuDotsBold from "~icons/solar/menu-dots-bold";
  import BallIcon from "~icons/solar/basketball-bold-duotone";
  import { getEventTestingData } from "#lib/utils/eventTestData.ts";
  import LinkButton from "#lib/components/input/LinkButton.svelte";
  import EnabledSwitch from "#lib/components/input/EnabledSwitch.svelte";
  import PopoverButton from "#lib/components/popover/PopoverButton.svelte";
  import { testEvent, deleteEvent, updateEvent } from "#lib/api/eventModel.ts";
  import ControlledCheckbox from "#lib/components/input/ControlledCheckbox.svelte";
  import { confirmDialog } from "#lib/components/dialog/GlobalConfirmDialog.svelte";
  import PopoverCloseButton from "#lib/components/popover/PopoverCloseButton.svelte";
  import type { VEvent } from "#lib/api/types.ts";
  import EventItemDetail from "./EventItemDetail.svelte";

  type Props = {
    config: VEvent;

    selected: boolean;
    onToggleSelected: VoidFunction;
  };

  const { config, selected, onToggleSelected }: Props = $props();

  async function onDelete() {
    const confirm = await confirmDialog({
      title: "Confirm Delete",
      description: "Are you sure you want to delete this event?",
    });

    if (!confirm) {
      return;
    }

    const deletePromise = deleteEvent(config.id);

    toast.promise(deletePromise, {
      loading: "Deleting event...",
      success: "Deleted event",
      error: toastErrorMessage("Failed to delete event"),
    });
  }

  async function onChangeDisabled(value: boolean) {
    const updatePromise = updateEvent({
      eventId: config.id,
      update: {
        enabled: value,
      },
    });

    toast.promise(updatePromise, {
      loading: value ? "Enabling..." : "Disabling...",
      success: value ? "Enabled " + config.name : "Disabled " + config.name,
      error: toastErrorMessage(value ? "Failed to enable" : "Failed to disable"),
    });
  }

  function onTest() {
    if (config === undefined) return;

    const eventData = getEventTestingData(config.config.trigger.type);
    const throwPromise = testEvent(config.id, eventData);

    toast.promise(throwPromise, {
      loading: "Running test event...",
      success: "Tested event",
      error: toastErrorMessage("Failed to test event"),
    });
  }
</script>

{#snippet popoverContent()}
  <PopoverCloseButton type="button" onclick={onTest}><BallIcon /> Test</PopoverCloseButton>
  <LinkButton href={resolve("/events/[id]", { id: config.id })}><SettingsIcon /> View</LinkButton>
  <Button onclick={onDelete}><DeleteIcon /> Delete</Button>
{/snippet}

<div class="event" data-enabled={config.enabled}>
  <div class="event__base">
    <ControlledCheckbox checked={selected} onCheckedChange={onToggleSelected} />

    <div class="event__content">
      <a title={config.name} href={resolve("/events/[id]", { id: config.id })} class="event__name">
        {config.name}
      </a>
    </div>

    <div class="actions">
      <EnabledSwitch checked={config.enabled} onCheckedChange={onChangeDisabled} />

      <PopoverButton content={popoverContent} contentProps={{ align: "start", side: "left" }}>
        <SolarMenuDotsBold />
      </PopoverButton>
    </div>
  </div>

  <EventItemDetail config={config.config} />
</div>

<style>
  .event {
    background-color: #1a1a1a;
    border: 1px solid #2f2f2f;
    border-radius: 5px;

    display: flex;
    flex-flow: column;

    padding: 0.5rem;
    overflow: hidden;
    gap: 0.5rem;

    height: 100px;
  }

  .event__base {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    height: 60px;
    gap: 1rem;
  }

  .event__name {
    color: #fff;
    font-weight: bold;

    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    text-decoration: none;
  }

  .event__name:hover {
    text-decoration: underline;
  }

  .event__content {
    display: flex;
    flex: auto;
    align-items: center;
    overflow: hidden;
  }

  .actions {
    display: flex;
    gap: 1rem;
    align-items: center;
    flex-shrink: 0;
  }
</style>
