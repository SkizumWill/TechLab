<script lang="ts">
	interface Props {
		size?: number;
	}
	let { size = 22 }: Props = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 40 40"
	fill="none"
	stroke="currentColor"
	stroke-width="1.7"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d="m20 4 14 6v10c0 8-9 14-14 17C15 34 6 28 6 20V10Z" />
	<path d="m13 19 5 5 10-11" />
</svg>
