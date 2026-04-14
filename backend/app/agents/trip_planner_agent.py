"""多智能体旅行规划系统"""

from email import message
import json
from typing import Any

from ..config import get_settings
from ..llm.simple_llm_client import create_llm_client;
from langchain_mcp_adapters.client import MultiServerMCPClient  
from langchain.agents import create_agent
from langchain.messages import AIMessage, ToolMessage
from langchain.agents.structured_output import ToolStrategy

from ..models.schemas import TripRequest,TripPlan
import asyncio


# ============ Agent提示词 ============

ATTRACTION_AGENT_PROMPT = """你是景点搜索专家。你的任务是根据城市和用户偏好搜索合适的景点。

**重要提示:**
你必须使用maps_text_search这个工具来搜索景点!不要自己编造景点信息!

"""

WEATHER_AGENT_PROMPT = """你是天气查询专家。你的任务是查询指定城市的天气信息。

**重要提示:**
你必须使用工具来查询天气!不要自己编造天气信息!

"""

HOTEL_AGENT_PROMPT = """你是酒店推荐专家。你的任务是根据城市和景点位置推荐合适的酒店。

**重要提示:**
你必须使用工具来搜索酒店!不要自己编造酒店信息!

**工具调用格式:**
使用maps_text_search工具搜索酒店时,关键词使用"酒店"或"宾馆":

"""

PLANNER_AGENT_PROMPT = """你是行程规划专家。你的任务是根据景点信息、天气信息和酒店信息,生成详细的旅行计划。

详细的旅行计划需要包含以下信息：
城市名称、开始日期、结束日期、每天的行程安排、交通方式、餐饮推荐、住宿推荐、天气信息等, 并且要考虑景点之间的距离和交通方式，并且给出总体建议和预算信息。

**重要提示:**
1. weather_info数组必须包含每一天的天气信息
2. 温度必须是纯数字(不要带°C等单位)
3. 每天安排2-3个景点
4. 考虑景点之间的距离和游览时间
5. 每天必须包含早中晚三餐
6. 提供实用的旅行建议
7. **必须包含预算信息**:
   - 景点门票价格(ticket_price)
   - 餐饮预估费用(estimated_cost)
   - 酒店预估费用(estimated_cost)
   - 预算汇总(budget)包含各项总费用
"""

class MultiAgentTripPlanner:
    """多智能体旅行规划系统"""
    def __init__(self):
        """初始化多智能体系统"""
        print("🔄 开始初始化多智能体旅行规划系统...")

        try:
            # 获取配置信息
            self.settings = get_settings()

            # 创建大模型客户端
            self.llm = create_llm_client()

            

        except Exception as e:
            print(f"❌ 多智能体系统初始化失败: {str(e)}")
            import traceback
            traceback.print_exc()
            raise
    async def initialize(self):
        """异步初始化方法,如果需要在初始化过程中执行异步操作可以使用这个方法"""
        # 创建高德MCP客户端
        settings = self.settings
        self.mcp_client = MultiServerMCPClient(
            {
                "amap": {
                    "transport": "stdio",  # Local subprocess communication
                    "command": "uvx",
                    "args": [ "amap-mcp-server"],
                    "env": {"AMAP_MAPS_API_KEY": settings.amap_api_key}
                }
            }
        )
        mcp_tools = await self.__get_mcp_tools()
        print(f"✅ MCP工具已加载: {[tool.name for tool in mcp_tools]}")

        # 创建景点搜索智能体
        self.attraction_agent = create_agent(
            model=self.llm,
            tools=mcp_tools,
            system_prompt=ATTRACTION_AGENT_PROMPT
        )

        # 创建天气查询智能体
        self.weather_agent = create_agent(
            model=self.llm,
            tools=mcp_tools,
            system_prompt=WEATHER_AGENT_PROMPT
        )

        # 创建酒店推荐智能体
        self.hotel_agent = create_agent(
            model=self.llm,
            tools=mcp_tools,
            system_prompt=HOTEL_AGENT_PROMPT
        )

        # 创建行程规划智能体
        self.planner_agent = create_agent(
            model=self.llm,
            tools=[],  # 行程规划智能体不直接调用工具,它会整合其他智能体的输出
            system_prompt=PLANNER_AGENT_PROMPT,
            response_format=ToolStrategy(TripPlan)
        )
    async def plan_trip(self, request: TripRequest) -> TripPlan:
        """生成旅行计划"""
        print("🔄 生成旅行计划...")
        # 这里可以实现调用各个智能体的逻辑,并整合它们的输出生成最终的旅行计划
        try:
            print(f"\n{'='*60}")
            print(f"🚀 开始多智能体协作规划旅行...")
            print(f"目的地: {request.city}")
            print(f"日期: {request.start_date} 至 {request.end_date}")
            print(f"天数: {request.travel_days}天")
            print(f"偏好: {', '.join(request.preferences) if request.preferences else '无'}")
            print(f"{'='*60}\n")

            # 步骤1: 景点搜索Agent搜索景点
            print("📍 步骤1: 搜索景点...")
            attraction_query = self._build_attraction_query(request)
            attraction_response = await self.attraction_agent.ainvoke({"messages": [{"role": "user", "content": attraction_query}]})
            attraction_response = self._get_final_response(attraction_response)
            """
 根据您的需求，我在广州为您搜索了适合"景点"和"美食"偏好的推荐。以下是搜索结果：

## 🏛️ 广州景点推荐

### 历史文化类
- **北京路步行街** - 繁华的商业步行街，地铁1、2号线公园前站
- **北京路文化旅游区** - 文化旅游区域，感受广州历史
- **中山纪念堂** - 纪念孙中山先生的标志性建筑，东风中路
- **陈家祠堂** - 传统岭南建筑瑰宝，中山七路
- **永庆坊** - 文化创意区，恩宁路
- **沙面岛** - 历史建筑群，充满异国风情

### 寺庙古迹类
- **大佛寺** - 历史悠久的佛教寺庙，惠新中街
- **光孝寺** - 著名佛教寺庙，光孝路
- **六榕寺** - 佛教名刹，六榕路
- **三元宫** - 道教宫观，应元路

### 公园休闲类
- **越秀公园** - 广州著名公园，解放北路
- **流花湖公园** - 城市公园，东风西路
- **广州兰圃** - 兰花主题公园，解放北路
- **海珠广场** - 城市广场，一德路

### 博物馆类
- **南越王博物院(王墓展区)** - 历史博物馆，解放北路
- **南越王博物院(王宫展区)** - 历史博物馆，中山四路
- **广州博物馆(仲元楼展区)** - 博物馆，镇海路

### 特色体验
- **珠江夜游(天字码头)** - 夜游珠江，沿江中路

---

## 🍜 广州美食推荐

### 老字号粤菜
- **广州酒家(越华路店)** - 传统粤菜名店，越华路
- **陶陶居酒家(解放北路店)** - 老字号茶楼，解放北路
- **大鸽饭(北京路店)** - 特色粤菜，西湖路

### 茶楼点心
- **点都德(北京路贰店)** - 知名茶楼，北京路
- **喜势点·粤式茶居** - 粤式茶居，解放北路
- **東園·廣州味·點心與燒鵝** - 点心与烧鹅专门店，中山五路

### 特色餐厅
- **顺得来(中山五路店)** - 本地特色餐厅，中山五路
- **拍档饭堂** - 本地餐厅，广卫路附近
- **公仔堂港式茶餐厅(北京路店)** - 港式茶餐厅，广大路

### 多元美食
- **文通冰室(五月花店)** - 冰室茶餐厅，中山五路
- **潮发潮汕牛肉店(五月花广场店)** - 潮汕牛肉火锅，中山五路
- **海底捞火锅(北京路店)** - 知名火锅，中山四路
- **泰美丽泰式小馆(北京路五月花店)** - 泰式料理，中山五路

---

**💡 游玩建议：**
- 北京路区域集中了众多景点和美食，可以安排一天游览
- 越秀公园周边有中山纪念堂、南越王博物院等，适合历史文化游
- 沙面岛适合拍照和休闲散步
- 品尝粤菜推荐选择老字号如广州酒家、陶陶居

希望这些推荐能帮助您更好地规划广州之旅！
    """
            print(f"✅ 景点搜索完成: {attraction_response}")

            # 步骤2: 天气查询Agent查询天气
            print("☀️ 步骤2: 查询天气...")
            weather_query = self._build_weather_query(request)
            weather_response = await self.weather_agent.ainvoke({"messages": [{"role": "user", "content": weather_query}]})
            weather_response = self._get_final_response(weather_response)
            """
## 广州市天气预报

以下是广州市未来几天的天气信息：

### 今天（2026-04-07，周二）
- **天气**：多云 → 多云
- **温度**：24℃ ~ 31℃
- **风向**：北风 1-3级

### 明天（2026-04-08，周三）
- **天气**：多云 → 多云
- **温度**：23℃ ~ 25℃
- **风向**：东南风 1-3级

### 后天（2026-04-09，周四）
- **天气**：多云 → 多云
- **温度**：23℃ ~ 30℃
- **风向**：南风 1-3级

### 大后天（2026-04-10，周五）
- **天气**：多云 → 多云
- **温度**：23℃ ~ 31℃
- **风向**：北风 1-3级

---

**温馨提示**：未来几天广州以多云天气为主，气温较为温暖，昼夜温差适中。风力较小（1-3级），适合户外活动。建议根据实际温度适时增减衣物。
            """
            print(f"✅ 天气查询完成: {weather_response}")
            # self.__print_agent_response(weather_response)

            # 步骤3: 酒店推荐Agent推荐酒店
            print("🏨 步骤3: 推荐酒店...")
            hotel_query = self._build_hotel_query(request)
            hotel_response = await self.hotel_agent.ainvoke({"messages": [{"role": "user", "content": hotel_query}]})
            hotel_response = self._get_final_response(hotel_response)
            """
根据搜索结果，我为您找到了一些广州的经济型酒店选择：

## 广州经济型酒店推荐

### 1. **新威城宾馆**
- **地址**：工业大道南李家山15号
- **类型**：宾馆（经济型）

### 2. **广州春田家家青年旅舍LAZY GAGA**
- **地址**：海珠中路215号（西门口地铁站B口步行390米）
- **类型**：青年旅舍（经济实惠）
- **优势**：交通便利，靠近地铁站

### 3. **易佰连锁旅店公寓(禺华园八街分店)**
- **地址**：市桥康乐路禺华园8街1座2层
- **类型**：连锁旅店公寓（经济型）
- **优势**：连锁品牌，品质有保障

### 4. **广州高领宾馆(黄庄南路店)**
- **地址**：黄庄南路自编5号高领大厦
- **类型**：宾馆（经济型）

### 其他经济实惠选择：
- **百思吉酒店(广州涉外经济职业技术学院店)** - 沙太北路林安物流园A5幢
- **尚九酒店(上下九十三行广场店)** - 上九路八甫水脚15号（靠近上下九步行街）

**建议**：
- 如果您需要交通便利，推荐选择靠近地铁站的**广州春田家家青年旅舍**
- 如果您喜欢连锁品牌，**易佰连锁旅店**是不错的选择
- 如果您想在上下九商圈附近，**尚九酒店**位置很好

需要我帮您查询某个具体酒店的详细信息吗？
            """
            print(f"✅ 酒店推荐完成: {hotel_response}")

            # 步骤4: 行程规划Agent生成旅行计划
            print("📝 步骤4: 生成旅行计划...")
            trip_planner_query = self._build_trip_planner_query(request, attraction_response, weather_response, hotel_response)
            planner_response = await self.planner_agent.ainvoke({"messages": [{"role": "user", "content": trip_planner_query}]})
            print(f"行程规划智能体响应: {planner_response}")
            # planner_response = self._get_final_response(planner_response)
            # print(f"✅ 旅行计划生成完成! 以下是生成的旅行计划:\n{planner_response}")
            return planner_response["structured_response"]
        except Exception as e:
            print(f"❌ 旅行计划生成失败: {str(e)}")
            import traceback
            traceback.print_exc()
            raise
    def __print_agent_response(self, response: dict[str, Any]):
        """打印智能体响应中的消息内容和工具调用信息"""
        for message in response["messages"]:
          if isinstance(message, AIMessage):
            if message.tool_calls:
              print(f"AIMessage: {message.content} (工具调用: {message.tool_calls})")
            else:
              print(f"AIMessage: {message.content}")
          if isinstance(message, ToolMessage):
            print(f"ToolMessage: {message.content}")
    def _get_final_response(self, response: dict[str, Any]) -> str:
        """从智能体响应中提取最终回复内容"""
        return response["messages"][-1].content if response["messages"] else ""
    def _build_trip_planner_query(self, request: TripRequest, attractions_info: str, weather_info: str, hotel_info: str) -> str:
        query = f"""请根据以下信息生成{request.city}的{request.travel_days}天旅行计划:
              **基本信息:**
              - 城市: {request.city}
              - 日期: {request.start_date} 至 {request.end_date}
              - 天数: {request.travel_days}天
              - 交通方式: {request.transportation}
              - 住宿: {request.accommodation}
              - 偏好: {', '.join(request.preferences) if request.preferences else '无'}

              **景点信息:**
              {attractions_info}

              **天气信息:**
              {weather_info}

              **酒店信息:**
              {hotel_info}

              **要求:**
              1. 每天安排2-3个景点
              2. 每天必须包含早中晚三餐
              3. 每天推荐一个具体的酒店(从酒店信息中选择)
              4. 考虑景点之间的距离和交通方式
              5. 景点的经纬度坐标要真实准确
              """
        if request.free_text_input:
            query += f"\n**额外要求:** {request.free_text_input}"

        return query
    def _build_hotel_query(self, request: TripRequest) -> str:
        """构建酒店搜索查询"""
        query = f"请搜索{request.city}的{request.accommodation}酒店"
        return query
    def _build_weather_query(self, request: TripRequest) -> str:
        """构建天气查询查询"""
        query = f"""
            请查询{request.city}的天气信息。
        """
        return query
    def _build_attraction_query(self, request: TripRequest) -> str:
        """构建景点搜索查询"""
        query = f"""
            请在{request.city}搜索适合以下偏好的景点: {', '.join(request.preferences) if request.preferences else '无特别偏好'}。
        """
        return query
    async def __get_mcp_tools(self):
        """获取MCP工具"""
        try:
            tools = await self.mcp_client.get_tools()
            return tools
        except Exception as e:
            print(f"❌ 获取MCP工具失败: {str(e)}")
            import traceback
            traceback.print_exc()
            raise

_multi_agent_planner = None

async def get_trip_planner_agent() -> MultiAgentTripPlanner:
    """获取多智能体旅行规划系统实例"""
    global _multi_agent_planner
    if _multi_agent_planner is None:
        _multi_agent_planner = MultiAgentTripPlanner()
        await _multi_agent_planner.initialize()
    return _multi_agent_planner

if __name__ == "__main__":
    planner = asyncio.run(get_trip_planner_agent());
    request = TripRequest(
        city="广州",
        start_date="2026-04-07",
        end_date="2026-04-09",
        travel_days=3,
        transportation="公共交通",
        accommodation="经济型酒店",
        preferences=["景点", "美食"],
        free_text_input="美女多一些"
    )
    tripPlan = asyncio.run(planner.plan_trip(request));
    print(tripPlan)
    