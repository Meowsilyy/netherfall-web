window.NETHERFALL_CONFIG = {
  serverName: "Netherfall SMP",
  serverIp: "netherfallsmp.xyz",
  discordUrl: "https://discord.gg/YWT4sr4SJB",
  checkoutUrl: "",
  hosting: {
    currentRaised: 0,
    goalAmount: 3000
  },
  paymentMethods: ["JazzCash", "Easypaisa", "All Pakistani Banks", "Credit Card"],
  recentPaymentsApiUrl: "",
  recentPayments: [
    { username: "???", item: "???", time: "???", avatar: "/assets/images/placeholder-head.png" },
    { username: "???", item: "???", time: "???", avatar: "/assets/images/placeholder-head.png" },
    { username: "???", item: "???", time: "???", avatar: "/assets/images/placeholder-head.png" },
    { username: "???", item: "???", time: "???", avatar: "/assets/images/placeholder-head.png" },
    { username: "???", item: "???", time: "???", avatar: "/assets/images/placeholder-head.png" }
  ],
  categories: [
    {
      id: "ranks",
      name: "Ranks",
      description: "Unlock powerful perks and stand out on the server.",
      image: "/assets/images/ranks.png"
    },
    {
      id: "coins",
      name: "Coins",
      description: "Purchase Coins for items, keys, kits, and more.",
      image: "/assets/images/coins.png"
    },
    {
      id: "rank-upgrades",
      name: "Rank Upgrades",
      description: "Upgrade your existing rank for less than buying the destination rank normally.",
      image: "/assets/images/rank-upgrades.png"
    },
    {
      id: "punishments",
      name: "Punishments",
      description: "Unmute and unban options for eligible players.",
      image: "/assets/images/punishments.png"
    }
  ],
  products: {
    vampire: {
      category: "ranks",
      name: "Vampire Rank",
      price: "600 PKR",
      image: "/assets/images/vampire.png",
      description: "Unlock powerful perks and stand out on the server with the Vampire Rank!",
      sections: [
        { title: "Perks", items: ["Exclusive [Vampire] Prefix", "Exclusive Vampire Role on Discord", "Instant RTP Teleportation", "Access to the Vampire Kit", "Set up to 5 Homes", "Access to 3 Player Vaults (/pv)", "Green Chat Color"] },
        { title: "Commands", items: ["/craft", "Access to all Scout Rank Commands", "/spin"] },
        { title: "Important Information", items: ["Permanent & Lifetime across all future seasons", "Vampire Kit can be claimed once per season"] }
      ]
    },
    immortal: {
      category: "ranks",
      name: "Immortal Rank",
      price: "800 PKR",
      image: "/assets/images/immortal.png",
      description: "Unlock legendary perks and stand out on the server with the Immortal Rank!",
      sections: [
        { title: "Perks", items: ["Exclusive [Immortal] Prefix", "Exclusive Immortal Role on Discord", "Instant RTP Teleportation", "Access to the Immortal Kit", "Set up to 6 Homes", "Access to 3 Player Vaults (/pv)", "Gold Chat Color"] },
        { title: "Commands", items: ["/craft", "Access to all Scout Rank Commands", "/spin", "/anvil", "/smithingtable"] },
        { title: "Important Information", items: ["Permanent & Lifetime across all future seasons", "Immortal Kit can be claimed once per season"] }
      ]
    },
    mythic: {
      category: "ranks",
      name: "Mythic Rank",
      price: "900 PKR",
      image: "/assets/images/mythic.png",
      description: "Unlock ultimate perks and stand out on the server with the Mythic Rank!",
      badge: "30 DAYS",
      sections: [
        { title: "Perks", items: ["Exclusive [Mythic] Prefix", "Exclusive Mythic Role on Discord", "Instant RTP Teleportation", "No RTP Cooldown", "Access to the Mythic Kit", "Set up to 7 Homes", "Access to 4 Player Vaults (/pv)", "Purple Chat Color"] },
        { title: "Commands", items: ["/craft", "Access to all Scout Rank Commands", "/spin", "/anvil", "/enderchest", "/smithingtable"] },
        { title: "Important Information", items: ["Monthly Rank", "Expires after 30 days", "Mythic Kit can be claimed once every 7 days"] }
      ]
    },
    "coins-500": {
      category: "coins",
      name: "500 Coins",
      price: "300 PKR",
      image: "/assets/images/coins-500.png",
      description: "Receive 500 Coins after your payment has been confirmed.",
      sections: [{ title: "Important Information", items: ["Coins are delivered after payment has been verified", "Coins are non-refundable once redeemed", "Coin balances are saved permanently unless otherwise announced"] }]
    },
    "coins-1000": {
      category: "coins",
      name: "1,000 Coins",
      price: "500 PKR",
      image: "/assets/images/coins-1000.png",
      description: "Receive 1,000 Coins after your payment has been confirmed.",
      sections: [{ title: "Important Information", items: ["Coins are delivered after payment has been verified", "Coins are non-refundable once redeemed", "Coin balances are saved permanently unless otherwise announced"] }]
    },
    "coins-2000": {
      category: "coins",
      name: "2,000 Coins",
      price: "900 PKR",
      image: "/assets/images/coins-2000.png",
      description: "Receive 2,000 Coins after your payment has been confirmed.",
      sections: [{ title: "Important Information", items: ["Coins are delivered after payment has been verified", "Coins are non-refundable once redeemed", "Coin balances are saved permanently unless otherwise announced"] }]
    },
    "coins-5000": {
      category: "coins",
      name: "5,000 Coins",
      price: "2,000 PKR",
      image: "/assets/images/coins-5000.png",
      description: "Receive 5,000 Coins after your payment has been confirmed.",
      sections: [{ title: "Important Information", items: ["Coins are delivered after payment has been verified", "Coins are non-refundable once redeemed", "Coin balances are saved permanently unless otherwise announced"] }]
    },
    "upgrade-vampire": {
      category: "rank-upgrades",
      name: "Vampire Upgrade",
      price: "500 PKR",
      image: "/assets/images/upgrade.png",
      description: "Upgrade your current eligible rank to Vampire for less than buying Vampire as a normal rank purchase.",
      sections: [{ title: "Important Information", items: ["This is a rank upgrade, not a standalone rank purchase", "Upgrade pricing can be changed later from the central store configuration"] }]
    },
    "upgrade-immortal": {
      category: "rank-upgrades",
      name: "Immortal Upgrade",
      price: "700 PKR",
      image: "/assets/images/upgrade.png",
      description: "Upgrade your current eligible rank to Immortal for less than buying Immortal as a normal rank purchase.",
      sections: [{ title: "Important Information", items: ["This is a rank upgrade, not a standalone rank purchase", "Upgrade pricing can be changed later from the central store configuration"] }]
    },
    "upgrade-mythic": {
      category: "rank-upgrades",
      name: "Mythic Upgrade",
      price: "800 PKR",
      image: "/assets/images/upgrade.png",
      description: "Upgrade your current eligible rank to Mythic for less than buying Mythic as a normal rank purchase.",
      sections: [{ title: "Important Information", items: ["This is a rank upgrade, not a standalone rank purchase", "Mythic remains a 30-day rank", "Upgrade pricing can be changed later from the central store configuration"] }]
    },
    unmute: {
      category: "punishments",
      name: "Unmute",
      price: "600 PKR",
      image: "/assets/images/unmute.png",
      description: "Restore your chat access with an unmute purchase.",
      sections: [{ title: "Important Information", items: ["Make sure the correct Minecraft account details are used at checkout", "All punishment purchases are final once processed"] }]
    },
    unban: {
      category: "punishments",
      name: "Unban System",
      price: "From 1,000 PKR",
      image: "/assets/images/unban.png",
      description: "The unban price increases each time the same player purchases an unban.",
      unbanTiers: [
        { number: 1, label: "First Unban", price: "1,000 PKR" },
        { number: 2, label: "Second Unban", price: "3,000 PKR" },
        { number: 3, label: "Third Unban", price: "5,000 PKR" },
        { number: 4, label: "Fourth / Final Unban", price: "7,000 PKR" }
      ],
      maxPurchases: 4,
      sections: [{ title: "Important Information", items: ["The fourth purchased unban is the maximum", "After four purchased unbans, another unban cannot be purchased", "There is no fifth unban"] }]
    }
  }
};