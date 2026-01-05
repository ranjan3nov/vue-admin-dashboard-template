<script setup>
import { computed, ref, watch } from "vue";
import axios from 'axios';
import detectOutsideClick from "@/helpers/detectClickOutside.js";

const props = defineProps({
    modelValue: String,
    placeholder: String,
    searchUrl: String,
    searchParam: String,
    searchResultKey: String,
    staticList: {  // NEW: Support for local data
        type: Array,
        default: () => []
    },
    parentRef: {
        type: String,
        default: null,
    },
});
const emit = defineEmits(["update:modelValue"]);
const results_ref = ref();
let showResults = ref(true);

const proxyModelValue = computed({
    get() {
        return props.modelValue;
    },
    set(val) {
        emit("update:modelValue", val);
    },
});

detectOutsideClick(results_ref, () => {
    showResults.value = false;
});

let list = ref([]);
let results = ref([]);

function getList() {
    if (proxyModelValue.value === "") {
        results.value = [];
        return;
    }
    
    // API SEARCH
    if (props.searchUrl) {
        axios
        .get(
            props.searchUrl +
                "?" +
                props.searchParam +
                "=" +
                proxyModelValue.value
        )
        .then((response) => {
            results.value = response.data;
        })
        .catch(err => {
            console.error("Autocomplete API Error:", err);
            results.value = [];
        });
    } 
    // STATIC SEARCH (Fallback)
    else if (props.staticList.length > 0) {
         results.value = props.staticList.filter(item => 
            String(item[props.searchResultKey]).toLowerCase().includes(proxyModelValue.value.toLowerCase())
         );
    }
}

let arrowCounter = ref(-1);

function onArrowDown() {
    if (arrowCounter.value < list.value.length) {
        arrowCounter.value++;
    }
}

function onArrowUp() {
    if (arrowCounter.value > 0) {
        arrowCounter.value = arrowCounter.value - 1;
    }
}

function onEnter() {
    if (arrowCounter.value >= 0 && list.value[arrowCounter.value]) {
        proxyModelValue.value =
            list.value[arrowCounter.value][props.searchResultKey];
        showResults.value = false;
        arrowCounter.value = -1;
    }
}

watch(results, (value) => {
    list.value = value;
    showResults.value = true;
});
</script>

<template>
    <div class="relative w-full">
        <input
            type="text"
            ref="input_ref"
            class="cp-form-control w-full"
            :placeholder="placeholder"
            v-model="proxyModelValue"
            :ref="parentRef"
            autocomplete="off"
            @input="getList"
            @keydown.down.prevent="onArrowDown"
            @keydown.up.prevent="onArrowUp"
            @keydown.enter.prevent="onEnter"
        />
        <ul
            v-show="showResults && list.length > 0"
            ref="results_ref"
            class="z-50 absolute w-full text-sm rounded bg-white border-1 border-gray-200 shadow-lg list-none p-0 m-0 overflow-hidden"
            style="top: 100%; left: 0;"
        >
            <li
                v-for="(item, i) in list"
                :key="i"
                class="py-2 px-3 cursor-pointer hover:bg-gray-100 transition-colors"
                :class="{ 'bg-gray-100': i === arrowCounter }"
                @click="
                    proxyModelValue = item[searchResultKey];
                    showResults = false;
                "
            >
                {{ item[searchResultKey] }}
            </li>
        </ul>
    </div>
</template>

<style scoped>
.relative {
    position: relative;
}
.absolute {
    position: absolute;
}
</style>
