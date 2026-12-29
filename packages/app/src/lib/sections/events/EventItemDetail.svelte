<script lang="ts">
  import SolarGiftBoldDuotone from "~icons/solar/gift-bold-duotone";
  import SolarKeyboardBoldDuotone from "~icons/solar/keyboard-bold-duotone";
  import SolarMoneyBagBoldDuotone from "~icons/solar/money-bag-bold-duotone";
  import SolarStopwatchBoldDuotone from "~icons/solar/stopwatch-bold-duotone";
  import SolarHandMoneyBoldDuotone from "~icons/solar/hand-money-bold-duotone";
  import SolarHandHeartBoldDuotone from "~icons/solar/hand-heart-bold-duotone";
  import SolarBasketballBoldDuotone from "~icons/solar/basketball-bold-duotone";
  import SolarBoltCircleBoldDuotone from "~icons/solar/bolt-circle-bold-duotone";
  import SolarTextSquareBoldDuotone from "~icons/solar/text-square-bold-duotone";
  import SolarCodeSquareBoldDuotone from "~icons/solar/code-square-bold-duotone";
  import SolarArrowRightBoldDuotone from "~icons/solar/arrow-right-bold-duotone";
  import SolarSkateboardingBoldDuotone from "~icons/solar/skateboarding-bold-duotone";
  import SolarChatSquareCodeBoldDuotone from "~icons/solar/chat-square-code-bold-duotone";
  import SolarEmojiFunnyCircleBoldDuotone from "~icons/solar/emoji-funny-circle-bold-duotone";
  import SolarUsersGroupRoundedBoldDuotone from "~icons/solar/users-group-rounded-bold-duotone";
  import { type EventConfig, EventOutcomeType, EventTriggerType } from "#lib/api/types.ts";
  import SolarHeadphonesRoundSoundBoldDuotone from "~icons/solar/headphones-round-sound-bold-duotone";
  import type { Component } from "svelte";

  type Props = {
    config: EventConfig;
  };

  const { config }: Props = $props();

  type DetailColor = "purple" | "red" | "yellow" | "green" | "blue";

  interface DetailConfig {
    icon: Component;
    name: string;
    color: DetailColor;
  }

  function detail(icon: Component, name: string, color: DetailColor): DetailConfig {
    return { icon, name, color };
  }

  const TRIGGER_DETAILS_DEFINITIONS: Record<EventTriggerType, DetailConfig> = {
    [EventTriggerType.Redeem]: detail(SolarBoltCircleBoldDuotone, "Redeem", "purple"),
    [EventTriggerType.Command]: detail(SolarTextSquareBoldDuotone, "Command", "red"),
    [EventTriggerType.Follow]: detail(SolarUsersGroupRoundedBoldDuotone, "Follow", "yellow"),
    [EventTriggerType.Subscription]: detail(
      SolarUsersGroupRoundedBoldDuotone,
      "Subscription",
      "green",
    ),
    [EventTriggerType.GiftedSubscription]: detail(
      SolarGiftBoldDuotone,
      "Gifted Subscription",
      "blue",
    ),
    [EventTriggerType.Bits]: detail(SolarHandMoneyBoldDuotone, "Gifted Bits", "purple"),
    [EventTriggerType.Raid]: detail(SolarSkateboardingBoldDuotone, "Raid", "red"),
    [EventTriggerType.Timer]: detail(SolarStopwatchBoldDuotone, "Timer", "green"),
    [EventTriggerType.AdBreakBegin]: detail(SolarMoneyBagBoldDuotone, "Ad Break Started", "blue"),
    [EventTriggerType.ShoutoutReceive]: detail(
      SolarHandHeartBoldDuotone,
      "Shoutout Received",
      "purple",
    ),
  };

  const OUTCOME_DETAILS_DEFINITIONS: Record<EventOutcomeType, DetailConfig> = {
    [EventOutcomeType.ThrowBits]: detail(SolarHandMoneyBoldDuotone, "Throw Bits", "green"),
    [EventOutcomeType.ChannelEmotes]: detail(
      SolarEmojiFunnyCircleBoldDuotone,
      "Channel Emotes",
      "yellow",
    ),
    [EventOutcomeType.Throwable]: detail(SolarBasketballBoldDuotone, "Throw Item", "purple"),
    [EventOutcomeType.TriggerHotkey]: detail(SolarKeyboardBoldDuotone, "Trigger Hotkey", "red"),
    [EventOutcomeType.PlaySound]: detail(
      SolarHeadphonesRoundSoundBoldDuotone,
      "Play Sound",
      "yellow",
    ),
    [EventOutcomeType.SendChatMessage]: detail(
      SolarChatSquareCodeBoldDuotone,
      "Send chat message",
      "green",
    ),
    [EventOutcomeType.Script]: detail(SolarCodeSquareBoldDuotone, "Run script", "purple"),
  };

  const triggerDetails = $derived(TRIGGER_DETAILS_DEFINITIONS[config.trigger.type]);
  const outcomeDetails = $derived(OUTCOME_DETAILS_DEFINITIONS[config.outcome.type]);
</script>

<div class="event__detail">
  {#if triggerDetails}
    <div class="detail" data-color={triggerDetails.color}>
      <triggerDetails.icon />
      {triggerDetails.name}
    </div>
  {/if}

  <span class="detail-arrow">
    <SolarArrowRightBoldDuotone />
  </span>

  {#if outcomeDetails}
    <div class="detail" data-color={outcomeDetails.color}>
      <outcomeDetails.icon />
      {outcomeDetails.name}
    </div>
  {/if}
</div>

<style>
  .event__detail {
    display: flex;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
    height: 40px;
    position: relative;
    align-items: center;
  }

  .detail-arrow {
    position: absolute;
    left: 50%;
    top: 50%;
    color: #999;
    font-size: 0.9rem;
    transform: translate(-50%, -50%);
  }

  .detail {
    opacity: 0.75;
    display: flex;
    gap: 0.5rem;
    margin: 0 0.2rem;
    background-color: #222;
    border: 1px solid #111;
    color: #ccc;
    font-size: 0.9rem;
    font-weight: normal;

    border-radius: 0.25rem;
    padding: 0.25rem 0.75rem;

    vertical-align: middle;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .detail[data-color="purple"] {
    border-color: #dd82f0;
    background-color: #3c1b42;
    color: #dd82f0;
  }

  .detail[data-color="red"] {
    border-color: #f08282;
    background-color: #421b1b;
    color: #f08282;
  }

  .detail[data-color="yellow"] {
    border-color: #eef082;
    background-color: #423f1b;
    color: #f0ee82;
  }

  .detail[data-color="green"] {
    border-color: #a1f082;
    background-color: #1b421b;
    color: #a1f082;
  }

  .detail[data-color="blue"] {
    border-color: #82bbf0;
    background-color: #1b2f42;
    color: #82bbf0;
  }
</style>
