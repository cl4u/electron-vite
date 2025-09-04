<template>
  <div class="robot-main">
    <el-row>
      <el-col :span="24">
        <div class="desktop-main-title">
          <h2>机器人列表矩阵</h2>
        </div>
      </el-col>
    </el-row>
    <el-form class="search-form" style="margin-left: 30px; margin-bottom: 20px" :model="searchForm">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="姓名">
            <el-input v-model="searchForm.name" placeholder="请输入姓名"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="地址">
            <el-input v-model="searchForm.address" placeholder="请输入地址"></el-input>
          </el-form-item>
        </el-col>
        <el-button @click="handleSearch">添加</el-button>
        <el-button type="primary" @click="handleSearch">查询</el-button>
        <el-button type="default" @click="resetSearch">重置</el-button>
      </el-row>
    </el-form>

    <el-row style="margin-left: 30px">
      <el-col :span="24">
        <el-table style="width: 100%" :data="filteredTableData">
          <el-table-column prop="date" label="日期" width="180"></el-table-column>
          <el-table-column prop="name" label="姓名" width="180"></el-table-column>
          <el-table-column prop="address" label="地址"></el-table-column>
        </el-table>
      </el-col>
    </el-row>

    <el-row style="text-align: center">
      <el-col :span="24" style="padding-top: 15px; display: flex; justify-content: center">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[5, 10, 20, 50]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="filteredTableData.length"
        >
        </el-pagination>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="">
import { ref, computed, onMounted } from 'vue'
const searchForm = ref({
  name: '',
  date: '',
  address: ''
})
const currentPage = ref(1)
const pageSize = ref(5)
const filteredData = ref([])
const tableData = ref([
  { date: '2016-05-02', name: '王小虎', address: '上海市普陀区金沙江路 1518 弄' },
  { date: '2016-05-04', name: '王小虎', address: '上海市普陀区金沙江路 1517 弄' },
  { date: '2016-05-01', name: '张小明', address: '北京市朝阳区建国路 12 号' },
  { date: '2016-05-03', name: '李小红', address: '广州市天河区珠江新城 6 号' }
])

const filteredTableData = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(startIndex, startIndex + pageSize.value)
})

const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}
const resetSearch = () => {
  searchForm.value = {
    name: '',
    date: '',
    address: ''
  }
  filteredData.value = tableData.value
  currentPage.value = 1
}
const handleSearch = () => {
  filteredData.value = tableData.value.filter((item) => {
    const matchesName = searchForm.value.name ? item.name.includes(searchForm.value.name) : true
    const matchesAddress = searchForm.value.address
      ? item.address.includes(searchForm.value.address)
      : true
    const matchesDate = searchForm.value.date
      ? new Date(item.date) >= new Date(searchForm.value.date[0]) &&
        new Date(item.date) <= new Date(searchForm.value.date[1])
      : true
    return matchesName && matchesAddress && matchesDate
  })
  currentPage.value = 1
}

onMounted(() => {
  filteredData.value = tableData.value
})
</script>

<style>
.robot-main {
  width: 100%;
  height: auto;
}
.desktop-main-title {
  width: auto;
  height: 100px;
  line-height: 100px;
  margin-left: 30px;
}
.search-form {
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
